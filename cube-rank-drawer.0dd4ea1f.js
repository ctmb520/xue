var e,t;"function"==typeof(e=globalThis.define)&&(t=e,e=null),function(t,r,n,a,s){var i="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof self?self:"undefined"!=typeof window?window:"undefined"!=typeof global?global:{},o="function"==typeof i[a]&&i[a],l=o.cache||{},c="undefined"!=typeof module&&"function"==typeof module.require&&module.require.bind(module);function u(e,r){if(!l[e]){if(!t[e]){var n="function"==typeof i[a]&&i[a];if(!r&&n)return n(e,!0);if(o)return o(e,!0);if(c&&"string"==typeof e)return c(e);var s=Error("Cannot find module '"+e+"'");throw s.code="MODULE_NOT_FOUND",s}f.resolve=function(r){var n=t[e][1][r];return null!=n?n:r},f.cache={};var d=l[e]=new u.Module(e);t[e][0].call(d.exports,f,d,d.exports,this)}return l[e].exports;function f(e){var t=f.resolve(e);return!1===t?{}:u(t)}}u.isParcelRequire=!0,u.Module=function(e){this.id=e,this.bundle=u,this.exports={}},u.modules=t,u.cache=l,u.parent=o,u.register=function(e,r){t[e]=[function(e,t){t.exports=r},{}]},Object.defineProperty(u,"root",{get:function(){return i[a]}}),i[a]=u;for(var d=0;d<r.length;d++)u(r[d]);if(n){var f=u(n);"object"==typeof exports&&"undefined"!=typeof module?module.exports=f:"function"==typeof e&&e.amd?e(function(){return f}):s&&(this[s]=f)}}({jKG7y:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r);var a=e("react/jsx-runtime"),s=e("react"),i=n.interopDefault(s),o=e("react-dom"),l=n.interopDefault(o),c=e("@plasmohq/storage/hook"),u=e("react-awesome-reveal"),d=e("./cube-components/daily-profit-list"),f=n.interopDefault(d),m=e("./cube-components/stable-list"),p=n.interopDefault(m),h=e("./cube-components/new-top-list"),x=n.interopDefault(h),g=e("./cube-components/influence-list"),y=n.interopDefault(g),v=e("./cube-components/active-list"),b=n.interopDefault(v),w=e("./cube-components/ring-list"),k=n.interopDefault(w),j=e("./cube-components/arena-list"),T=n.interopDefault(j),S=e("./cube-components/rebalancing-hot-list"),N=n.interopDefault(S),_=e("./cube-components/master-rebalancing-list"),C=n.interopDefault(_),$=e("~analytics-util");r.default=({isOpen:e,onClose:t,onCubeClick:r,onStockClick:n,isMiniMode:o=!1})=>{(0,s.useEffect)(()=>{e&&(0,$.PageViewEvent)("cube_rank_drawer").catch(console.error)},[e]);let[d,m]=(0,s.useState)("\u53d1\u73b0\u7ec4\u5408"),[h,g]=(0,s.useState)(!1),[v,w]=(0,s.useState)(null),[j,S]=(0,c.useStorage)("cube-leaderboard-selected-items",{\u53d1\u73b0\u7ec4\u5408:"daily-profit",\u64c2\u53f0\u699c:"day-ring",\u98ce\u4e91\u699c:"three-month-return",\u7ec4\u5408\u8c03\u4ed3\u70ed\u699c:"hot-buy",\u4f18\u8d28\u7ec4\u5408\u64ad\u62a5:""}),[_,E]=(0,s.useState)(null),[z,M]=(0,s.useState)(!1),O=(0,s.useRef)(null),I=(0,s.useRef)(null),H=(0,s.useRef)(null),F=(0,s.useRef)(new Map),D=(0,s.useRef)(!1);(0,s.useEffect)(()=>{e&&H.current&&!D.current?D.current=!0:e||(D.current=!1)},[e]);let P=["\u53d1\u73b0\u7ec4\u5408","\u64c2\u53f0\u699c","\u98ce\u4e91\u699c","\u7ec4\u5408\u8c03\u4ed3\u70ed\u699c","\u4f18\u8d28\u7ec4\u5408\u64ad\u62a5"],R={\u53d1\u73b0\u7ec4\u5408:[{id:"daily-profit",label:"\u65e5\u6536\u76ca\u699c",tooltip:"\u6309\u7167\u65e5\u6536\u76ca\u6392\u5e8f\uff0c\u53d1\u73b0\u5f53\u65e5\u6536\u76ca\u6700\u597d\u7ec4\u5408"},{id:"stable",label:"\u7a33\u5065\u699c",tooltip:"\u6309\u56de\u64a4\u4ece\u5c0f\u5230\u5927\u6392\u5e8f\uff0c\u53d1\u73b0\u7a33\u5065\u7ec4\u5408"},{id:"new-top",label:"\u65b0\u9ad8\u699c",tooltip:"\u6309\u65b0\u9ad8\u6b21\u6570\u4ece\u5927\u5230\u5c0f\u6392\u5e8f\uff0c\u53d1\u73b0\u6301\u7eed\u8d85\u9884\u671f\u7ec4\u5408"},{id:"influence",label:"\u5f71\u54cd\u529b\u699c",tooltip:"\u6309\u5173\u6ce8\u5ea6\u6392\u5e8f\uff0c\u53d1\u73b0\u6700\u5177\u5f71\u54cd\u529b\u7ec4\u5408"},{id:"active",label:"\u6d3b\u8dc3\u699c",tooltip:"\u6309\u7167\u8c03\u4ed3\u6d3b\u8dc3\u5ea6\u6392\u5e8f\uff0c\u53d1\u73b0\u6d3b\u8dc3\u9ad8\u8d28\u91cf\u7ec4\u5408"}],\u64c2\u53f0\u699c:[{id:"day-ring",label:"\u65e5\u699c",tooltip:"\u7403\u53cb\u901a\u8fc7\u7ec4\u5408\u8be6\u60c5\u9875\u5e95\u90e8\u7684 [\u63a8\u8350\u7ec4\u5408] \u6309\u94ae\u7684\u70b9\u8d5e\u63a8\u8350\u5f62\u6210\u7684\u65e5\u699c\u5355"},{id:"week-ring",label:"\u5468\u699c",tooltip:"\u7403\u53cb\u901a\u8fc7\u7ec4\u5408\u8be6\u60c5\u9875\u5e95\u90e8\u7684 [\u63a8\u8350\u7ec4\u5408] \u6309\u94ae\u7684\u70b9\u8d5e\u63a8\u8350\u5f62\u6210\u7684\u5468\u699c\u5355"},{id:"year-ring",label:"\u5e74\u699c",tooltip:"\u7403\u53cb\u901a\u8fc7\u7ec4\u5408\u8be6\u60c5\u9875\u5e95\u90e8\u7684 [\u63a8\u8350\u7ec4\u5408] \u6309\u94ae\u7684\u70b9\u8d5e\u63a8\u8350\u5f62\u6210\u7684\u5e74\u699c\u5355"}],\u98ce\u4e91\u699c:[{id:"three-month-return",label:"\u6700\u8fd1\u4e09\u4e2a\u6708",tooltip:"\u7ec4\u5408\u7efc\u5408\u5b9e\u529b\u79c0\u6700\u8fd1\u4e09\u4e2a\u6708\u699c\u5355"},{id:"half-year-return",label:"\u6700\u8fd1\u534a\u5e74",tooltip:"\u7ec4\u5408\u7efc\u5408\u5b9e\u529b\u79c0\u6700\u8fd1\u534a\u5e74\u699c\u5355"},{id:"year-return",label:"\u6700\u8fd1\u4e00\u5e74",tooltip:"\u7ec4\u5408\u7efc\u5408\u5b9e\u529b\u79c0\u6700\u8fd1\u4e00\u5e74\u699c\u5355"}],\u7ec4\u5408\u8c03\u4ed3\u70ed\u699c:[{id:"hot-buy",label:"\u8c03\u4ed3\u70ed\u4e70",tooltip:"\u7ec4\u5408\u70ed\u95e8\u4e70\u5165\u4e2a\u80a1\u6392\u884c"},{id:"hot-sell",label:"\u8c03\u4ed3\u70ed\u5356",tooltip:"\u7ec4\u5408\u70ed\u95e8\u5356\u51fa\u4e2a\u80a1\u6392\u884c"}],\u4f18\u8d28\u7ec4\u5408\u64ad\u62a5:[]},W=e=>{let t=j[e];return t&&R[e].find(e=>e.id===t)?.label||e},A=e=>t=>{t?F.current.set(e,t):F.current.delete(e)},L=e=>{let t=F.current.get(e),r=H.current;if(t&&r){let e=r.clientWidth,n=t.offsetLeft,a=n+t.offsetWidth,s=r.scrollLeft;a>s+e?r.scrollTo({left:a-e+40,behavior:"smooth"}):n<s&&r.scrollTo({left:Math.max(0,n-40),behavior:"smooth"})}},V=e=>{m(e),L(e)},B=e=>{E(e),O.current&&clearTimeout(O.current),O.current=setTimeout(()=>{M(!0)},1e3)},q=()=>{E(null),M(!1),O.current&&(clearTimeout(O.current),O.current=null)};(0,s.useEffect)(()=>{let e=e=>{I.current&&!I.current.contains(e.target)&&(g(!1),w(null))};return document.addEventListener("mousedown",e),()=>document.removeEventListener("mousedown",e)},[]),(0,s.useEffect)(()=>()=>{O.current&&clearTimeout(O.current)},[]);let Y=(0,s.useMemo)(()=>[{tab:"\u53d1\u73b0\u7ec4\u5408",menuItemId:"daily-profit",element:(0,a.jsx)(f.default,{onCubeClick:r,enabled:!1,isMiniMode:o})},{tab:"\u53d1\u73b0\u7ec4\u5408",menuItemId:"stable",element:(0,a.jsx)(p.default,{onCubeClick:r,enabled:!1,isMiniMode:o})},{tab:"\u53d1\u73b0\u7ec4\u5408",menuItemId:"new-top",element:(0,a.jsx)(x.default,{onCubeClick:r,enabled:!1,isMiniMode:o})},{tab:"\u53d1\u73b0\u7ec4\u5408",menuItemId:"influence",element:(0,a.jsx)(y.default,{onCubeClick:r,enabled:!1,isMiniMode:o})},{tab:"\u53d1\u73b0\u7ec4\u5408",menuItemId:"active",element:(0,a.jsx)(b.default,{onCubeClick:r,enabled:!1,isMiniMode:o})},{tab:"\u7ec4\u5408\u8c03\u4ed3\u70ed\u699c",menuItemId:"hot-buy",element:(0,a.jsx)(N.default,{type:1,onStockClick:n,enabled:!1})},{tab:"\u7ec4\u5408\u8c03\u4ed3\u70ed\u699c",menuItemId:"hot-sell",element:(0,a.jsx)(N.default,{type:2,onStockClick:n,enabled:!1})},{tab:"\u64c2\u53f0\u699c",menuItemId:"day-ring",element:(0,a.jsx)(k.default,{type:"day",onCubeClick:r,enabled:!1})},{tab:"\u64c2\u53f0\u699c",menuItemId:"week-ring",element:(0,a.jsx)(k.default,{type:"week",onCubeClick:r,enabled:!1})},{tab:"\u64c2\u53f0\u699c",menuItemId:"year-ring",element:(0,a.jsx)(k.default,{type:"year",onCubeClick:r,enabled:!1})},{tab:"\u98ce\u4e91\u699c",menuItemId:"three-month-return",element:(0,a.jsx)(T.default,{level:1,onCubeClick:r,enabled:!1})},{tab:"\u98ce\u4e91\u699c",menuItemId:"half-year-return",element:(0,a.jsx)(T.default,{level:2,onCubeClick:r,enabled:!1})},{tab:"\u98ce\u4e91\u699c",menuItemId:"year-return",element:(0,a.jsx)(T.default,{level:3,onCubeClick:r,enabled:!1})},{tab:"\u4f18\u8d28\u7ec4\u5408\u64ad\u62a5",menuItemId:"",element:(0,a.jsx)(C.default,{onCubeClick:r,onStockClick:n,enabled:!1})}],[r,n]),X=e=>{let t=j[e];if(!t||!R[e].length)switch(e){case"\u53d1\u73b0\u7ec4\u5408":return"\u53d1\u73b0\u4f18\u8d28\u7ec4\u5408";case"\u64c2\u53f0\u699c":return"\u7ec4\u5408\u7403\u53cb\u63a8\u8350\u699c";case"\u98ce\u4e91\u699c":return"\u7ec4\u5408\u7efc\u5408\u5b9e\u529b\u79c0";case"\u7ec4\u5408\u8c03\u4ed3\u70ed\u699c":return"\u7ec4\u5408\u8c03\u4ed3\u52a8\u6001";case"\u4f18\u8d28\u7ec4\u5408\u64ad\u62a5":return"\u5448\u73b0\u4f18\u8d28\u7ec4\u5408\u6700\u65b0\u8c03\u4ed3\u52a8\u5411";default:return""}let r=R[e].find(e=>e.id===t);return r?.tooltip||""};return(0,a.jsxs)("div",{className:`${e?"":"invisible pointer-events-none"}`,children:[(0,a.jsx)("div",{className:`fixed inset-0 bg-black transition-opacity duration-300 ease-in-out z-40 ${e?"opacity-50":"opacity-0"}`,onClick:t}),(0,a.jsxs)("div",{className:`fixed top-0 left-0 h-full bg-white z-50 transform transition-all duration-300 ease-in-out ${e?"translate-x-0":"-translate-x-full"} ${o?"w-[92%]":"w-[85%]"}`,onClick:e=>{e.target===e.currentTarget&&t()},children:[(0,a.jsxs)("div",{className:"sticky top-0 bg-white z-10",children:[(0,a.jsx)("div",{className:`flex items-center ${o?"h-8":"h-10"}`,children:(0,a.jsx)("div",{ref:H,className:"flex-1 whitespace-nowrap hide-scrollbar custom-scroll-container overflow-x-auto overflow-y-hidden h-full",onWheel:e=>{H.current&&(H.current.scrollLeft+=e.deltaY,M(!1),O.current&&(clearTimeout(O.current),O.current=null))},style:{overscrollBehavior:"none",scrollbarWidth:"none",msOverflowStyle:"none",WebkitOverflowScrolling:"touch"},children:(0,a.jsx)("div",{className:"flex min-w-fit items-center border-b border-slate-200 bg-slate-100 sticky top-0 py-1 px-2",style:{zIndex:1},children:(0,a.jsx)("div",{className:"flex w-full space-x-2 overflow-x-auto",children:P.map(e=>(0,a.jsx)("div",{className:"relative flex-shrink-0 group",ref:A(e),onMouseEnter:()=>B(e),onMouseLeave:q,children:(0,a.jsxs)("button",{className:`relative whitespace-nowrap flex items-center rounded-t-md transition-colors duration-150 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 focus-visible:ring-blue-500 focus-visible:ring-offset-slate-100 ${o?"h-7 px-0.5 text-[12px]":"h-9 px-1 text-xs font-medium"} ${d===e?"bg-white text-sky-600 shadow-sm":"text-slate-700 hover:bg-slate-200 hover:text-slate-900"}`,onClick:()=>V(e),children:[(0,a.jsxs)("div",{className:"relative h-full",style:{width:"80px"},children:[(0,a.jsx)("span",{className:`absolute inset-0 transition-opacity duration-200 ease-in-out truncate flex items-center justify-center font-medium ${_===e&&R[e].length>0&&j[e]?"opacity-0":"opacity-100"}`,children:e}),(0,a.jsx)("span",{className:`absolute inset-0 transition-opacity duration-200 ease-in-out truncate flex items-center justify-center font-medium ${_===e&&R[e].length>0&&j[e]?"opacity-100":"opacity-0"}`,children:W(e)})]}),(0,a.jsxs)("span",{className:`flex flex-col -space-y-1 ${o?"w-3":"w-4"} ${R[e].length>0?"cursor-pointer":"invisible"}`,onClick:t=>{R[e].length&&(t.stopPropagation(),v===e?g(!h):(w(e),g(!0)))},children:[(0,a.jsx)("svg",{className:o?"w-2.5 h-2.5":"w-3 h-3",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,a.jsx)("path",{d:"M18 15l-6-6-6 6"})}),(0,a.jsx)("svg",{className:o?"w-2.5 h-2.5":"w-3 h-3",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:(0,a.jsx)("path",{d:"M6 9l6 6 6-6"})})]})]})},e))})})})}),P.map(e=>{let t=F.current.get(e);if(!t||_!==e||!z)return null;let r=t.getBoundingClientRect(),n=document.querySelector(".drawer-content")||document.body,s=n.getBoundingClientRect(),i=r.left+r.width/2,o=s.left+20,c=s.right-20;i-75<o?i=o+75:i+75>c&&(i=c-75);let u="50%";if(i!==r.left+r.width/2){let e=r.left+r.width/2-i;u=`calc(50% + ${e}px)`}return(0,l.default).createPortal((0,a.jsxs)("div",{className:"fixed px-3 py-1.5 bg-blue-600 text-white text-xs rounded pointer-events-none break-words shadow-lg",style:{left:`${i}px`,width:"max-content",transform:"translateX(-50%)",top:`${r.bottom+10}px`,whiteSpace:"normal",lineHeight:"1.4",maxWidth:"180px",zIndex:999999},children:[(0,a.jsx)("div",{className:"absolute top-[-6px] w-0 h-0 border-l-[6px] border-r-[6px] border-b-[6px] border-l-transparent border-r-transparent border-b-blue-600",style:{left:u,transform:"translateX(-50%)"}}),X(e)]},`tooltip-${e}`),document.body)})]}),h&&v&&R[v].length>0&&(0,a.jsx)("div",{ref:I,className:`absolute bg-white shadow-lg z-50 ${o?"min-w-[140px]":"min-w-[160px]"}`,style:{...(e=>{try{let t=F.current.get(e),r=H.current;if(!t||!r)return{left:0,opacity:0};let n=r.offsetParent;if(!n)return{left:`${t.offsetLeft}px`};let a=t.getBoundingClientRect(),s=n.getBoundingClientRect(),i=o?140:160,l=a.left;l+i>window.innerWidth-8&&(l=window.innerWidth-i-8),l<8&&(l=8);let c=l-s.left;return{left:`${c}px`}}catch(r){console.error("Error calculating dropdown position:",r);let t=F.current.get(e);return{left:t?`${t.offsetLeft}px`:"0"}}})(v),top:o?"32px":"40px"},children:(0,a.jsx)("div",{className:`${o?"py-0.5":"py-1"}`,role:"menu",children:R[v].map(e=>(0,a.jsx)("button",{className:`block w-full text-left ${o?"px-3 py-1.5 text-xs":"px-4 py-2 text-sm"} ${v&&j[v]===e.id?"bg-gray-100 text-gray-900":"text-gray-700 hover:bg-gray-50"}`,onClick:()=>{v&&(S({...j,[v]:e.id}),g(!1))},children:e.label},e.id))})}),(0,a.jsx)("div",{className:"flex flex-col h-[calc(100%)]",children:(0,a.jsx)("div",{className:"relative flex-1 overflow-hidden",children:(()=>{let t=Y.find(({tab:e,menuItemId:t})=>d===e&&j[e]===t);if(!t)return null;let r=(0,i.default).cloneElement(t.element,{enabled:e,isMiniMode:o});return(0,a.jsx)(u.Fade,{duration:300,triggerOnce:!0,children:(0,a.jsx)("div",{className:"absolute inset-0",children:r})},`${t.tab}-${t.menuItemId}`)})()})})]})]})}},{"react/jsx-runtime":"8iOxN",react:"329PG","react-dom":"f20Gy","@plasmohq/storage/hook":"8QXHm","react-awesome-reveal":"iFLVf","./cube-components/daily-profit-list":"cfHRU","./cube-components/stable-list":"9N7a3","./cube-components/new-top-list":"hmDL4","./cube-components/influence-list":"bIsc5","./cube-components/active-list":"7AHrc","./cube-components/ring-list":"jDITS","./cube-components/arena-list":"fYuZh","./cube-components/rebalancing-hot-list":"94e0Z","./cube-components/master-rebalancing-list":"7XkM8","~analytics-util":"a3BRM","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],iFLVf:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"AttentionSeeker",()=>A),n.export(r,"Bounce",()=>J),n.export(r,"Fade",()=>ef),n.export(r,"Flip",()=>ev),n.export(r,"Hinge",()=>eS),n.export(r,"JackInTheBox",()=>eN),n.export(r,"Reveal",()=>D),n.export(r,"Roll",()=>e_),n.export(r,"Rotate",()=>eP),n.export(r,"Slide",()=>eX),n.export(r,"Zoom",()=>e2),n.export(r,"default",()=>D);var a=e("@emotion/react/jsx-runtime"),s=e("@emotion/react"),i=e("react"),o=e("react-intersection-observer"),l=e("react-is");let c=(0,s.keyframes)`
  from,
  20%,
  53%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    transform: translate3d(0, 0, 0);
  }

  40%,
  43% {
    animation-timing-function: cubic-bezier(0.755, 0.05, 0.855, 0.06);
    transform: translate3d(0, -30px, 0) scaleY(1.1);
  }

  70% {
    animation-timing-function: cubic-bezier(0.755, 0.05, 0.855, 0.06);
    transform: translate3d(0, -15px, 0) scaleY(1.05);
  }

  80% {
    transition-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
    transform: translate3d(0, 0, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, -4px, 0) scaleY(1.02);
  }
`,u=(0,s.keyframes)`
  from,
  50%,
  to {
    opacity: 1;
  }

  25%,
  75% {
    opacity: 0;
  }
`,d=(0,s.keyframes)`
  0% {
    transform: translateX(0);
  }

  6.5% {
    transform: translateX(-6px) rotateY(-9deg);
  }

  18.5% {
    transform: translateX(5px) rotateY(7deg);
  }

  31.5% {
    transform: translateX(-3px) rotateY(-5deg);
  }

  43.5% {
    transform: translateX(2px) rotateY(3deg);
  }

  50% {
    transform: translateX(0);
  }
`,f=(0,s.keyframes)`
  0% {
    transform: scale(1);
  }

  14% {
    transform: scale(1.3);
  }

  28% {
    transform: scale(1);
  }

  42% {
    transform: scale(1.3);
  }

  70% {
    transform: scale(1);
  }
`,m=(0,s.keyframes)`
  from,
  11.1%,
  to {
    transform: translate3d(0, 0, 0);
  }

  22.2% {
    transform: skewX(-12.5deg) skewY(-12.5deg);
  }

  33.3% {
    transform: skewX(6.25deg) skewY(6.25deg);
  }

  44.4% {
    transform: skewX(-3.125deg) skewY(-3.125deg);
  }

  55.5% {
    transform: skewX(1.5625deg) skewY(1.5625deg);
  }

  66.6% {
    transform: skewX(-0.78125deg) skewY(-0.78125deg);
  }

  77.7% {
    transform: skewX(0.390625deg) skewY(0.390625deg);
  }

  88.8% {
    transform: skewX(-0.1953125deg) skewY(-0.1953125deg);
  }
`,p=(0,s.keyframes)`
  from {
    transform: scale3d(1, 1, 1);
  }

  50% {
    transform: scale3d(1.05, 1.05, 1.05);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`,h=(0,s.keyframes)`
  from {
    transform: scale3d(1, 1, 1);
  }

  30% {
    transform: scale3d(1.25, 0.75, 1);
  }

  40% {
    transform: scale3d(0.75, 1.25, 1);
  }

  50% {
    transform: scale3d(1.15, 0.85, 1);
  }

  65% {
    transform: scale3d(0.95, 1.05, 1);
  }

  75% {
    transform: scale3d(1.05, 0.95, 1);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`,x=(0,s.keyframes)`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(-10px, 0, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(10px, 0, 0);
  }
`,g=(0,s.keyframes)`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(-10px, 0, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(10px, 0, 0);
  }
`,y=(0,s.keyframes)`
  from,
  to {
    transform: translate3d(0, 0, 0);
  }

  10%,
  30%,
  50%,
  70%,
  90% {
    transform: translate3d(0, -10px, 0);
  }

  20%,
  40%,
  60%,
  80% {
    transform: translate3d(0, 10px, 0);
  }
`,v=(0,s.keyframes)`
  20% {
    transform: rotate3d(0, 0, 1, 15deg);
  }

  40% {
    transform: rotate3d(0, 0, 1, -10deg);
  }

  60% {
    transform: rotate3d(0, 0, 1, 5deg);
  }

  80% {
    transform: rotate3d(0, 0, 1, -5deg);
  }

  to {
    transform: rotate3d(0, 0, 1, 0deg);
  }
`,b=(0,s.keyframes)`
  from {
    transform: scale3d(1, 1, 1);
  }

  10%,
  20% {
    transform: scale3d(0.9, 0.9, 0.9) rotate3d(0, 0, 1, -3deg);
  }

  30%,
  50%,
  70%,
  90% {
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, 3deg);
  }

  40%,
  60%,
  80% {
    transform: scale3d(1.1, 1.1, 1.1) rotate3d(0, 0, 1, -3deg);
  }

  to {
    transform: scale3d(1, 1, 1);
  }
`,w=(0,s.keyframes)`
  from {
    transform: translate3d(0, 0, 0);
  }

  15% {
    transform: translate3d(-25%, 0, 0) rotate3d(0, 0, 1, -5deg);
  }

  30% {
    transform: translate3d(20%, 0, 0) rotate3d(0, 0, 1, 3deg);
  }

  45% {
    transform: translate3d(-15%, 0, 0) rotate3d(0, 0, 1, -3deg);
  }

  60% {
    transform: translate3d(10%, 0, 0) rotate3d(0, 0, 1, 2deg);
  }

  75% {
    transform: translate3d(-5%, 0, 0) rotate3d(0, 0, 1, -1deg);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,k=(0,s.keyframes)`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`,j=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(-100%, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,T=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(100%, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,S=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(0, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,N=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,_=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(-100%, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,C=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,$=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(100%, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,E=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(2000px, 0, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,z=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(-100%, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,M=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(100%, -100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,O=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,I=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`;function H(e){var t;return t=()=>null,r=>r?e():t()}function F(e){return H(()=>({opacity:0}))(e)}let D=e=>{let{cascade:t=!1,damping:r=.5,delay:n=0,duration:c=1e3,fraction:u=0,keyframes:d=_,triggerOnce:f=!1,className:m,style:p,childClassName:h,childStyle:x,children:g,onVisibilityChange:y}=e,v=(0,i.useMemo)(()=>(function({duration:e=1e3,delay:t=0,timingFunction:r="ease",keyframes:n=_,iterationCount:a=1}){return(0,s.css)`
    animation-duration: ${e}ms;
    animation-timing-function: ${r};
    animation-delay: ${t}ms;
    animation-name: ${n};
    animation-direction: normal;
    animation-fill-mode: both;
    animation-iteration-count: ${a};

    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `})({keyframes:d,duration:c}),[c,d]);return void 0==g?null:"string"==typeof g||"number"==typeof g||"boolean"==typeof g?(0,a.jsx)(R,{...e,animationStyles:v,children:String(g)}):(0,l.isFragment)(g)?(0,a.jsx)(W,{...e,animationStyles:v}):(0,a.jsx)(a.Fragment,{children:(0,i.Children).map(g,(l,d)=>{if(!(0,i.isValidElement)(l))return null;let g=n+(t?d*c*r:0);switch(l.type){case"ol":case"ul":return(0,a.jsx)(s.ClassNames,{children:({cx:t})=>(0,a.jsx)(l.type,{...l.props,className:t(m,l.props.className),style:Object.assign({},p,l.props.style),children:(0,a.jsx)(D,{...e,children:l.props.children})})});case"li":return(0,a.jsx)(o.InView,{threshold:u,triggerOnce:f,onChange:y,children:({inView:e,ref:t})=>(0,a.jsx)(s.ClassNames,{children:({cx:r})=>(0,a.jsx)(l.type,{...l.props,ref:t,className:r(h,l.props.className),css:H(()=>v)(e),style:Object.assign({},x,l.props.style,F(!e),{animationDelay:g+"ms"})})})});default:return(0,a.jsx)(o.InView,{threshold:u,triggerOnce:f,onChange:y,children:({inView:e,ref:t})=>(0,a.jsx)("div",{ref:t,className:m,css:H(()=>v)(e),style:Object.assign({},p,F(!e),{animationDelay:g+"ms"}),children:(0,a.jsx)(s.ClassNames,{children:({cx:e})=>(0,a.jsx)(l.type,{...l.props,className:e(h,l.props.className),style:Object.assign({},x,l.props.style)})})})})}})})},P={display:"inline-block",whiteSpace:"pre"},R=e=>{var t,r;let{animationStyles:n,cascade:s=!1,damping:i=.5,delay:l=0,duration:c=1e3,fraction:u=0,triggerOnce:d=!1,className:f,style:m,children:p,onVisibilityChange:h}=e,{ref:x,inView:g}=(0,o.useInView)({triggerOnce:d,threshold:u,onChange:h});return(t=()=>(0,a.jsx)("div",{ref:x,className:f,style:Object.assign({},m,P),children:p.split("").map((e,t)=>(0,a.jsx)("span",{css:H(()=>n)(g),style:{animationDelay:l+t*c*i+"ms"},children:e},t))}),r=()=>(0,a.jsx)(W,{...e,children:p}),r=>r?t():r())(s)},W=e=>{let{animationStyles:t,fraction:r=0,triggerOnce:n=!1,className:s,style:i,children:l,onVisibilityChange:c}=e,{ref:u,inView:d}=(0,o.useInView)({triggerOnce:n,threshold:r,onChange:c});return(0,a.jsx)("div",{ref:u,className:s,css:H(()=>t)(d),style:Object.assign({},i,F(!d)),children:l})},A=e=>{let{effect:t="bounce",style:r,...n}=e,[s,o]=(0,i.useMemo)(()=>(function(e){switch(e){case"bounce":return[c,{transformOrigin:"center bottom"}];case"flash":return[u];case"headShake":return[d,{animationTimingFunction:"ease-in-out"}];case"heartBeat":return[f,{animationTimingFunction:"ease-in-out"}];case"jello":return[m,{transformOrigin:"center"}];case"pulse":return[p,{animationTimingFunction:"ease-in-out"}];case"rubberBand":return[h];case"shake":return[x];case"shakeX":return[g];case"shakeY":return[y];case"swing":return[v,{transformOrigin:"top center"}];case"tada":return[b];case"wobble":return[w]}})(t),[t]);return(0,a.jsx)(D,{keyframes:s,style:Object.assign({},r,o),...n})},L=(0,s.keyframes)`
  from,
  20%,
  40%,
  60%,
  80%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  20% {
    transform: scale3d(1.1, 1.1, 1.1);
  }

  40% {
    transform: scale3d(0.9, 0.9, 0.9);
  }

  60% {
    opacity: 1;
    transform: scale3d(1.03, 1.03, 1.03);
  }

  80% {
    transform: scale3d(0.97, 0.97, 0.97);
  }

  to {
    opacity: 1;
    transform: scale3d(1, 1, 1);
  }
`,V=(0,s.keyframes)`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: translate3d(0, -3000px, 0) scaleY(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(0, 25px, 0) scaleY(0.9);
  }

  75% {
    transform: translate3d(0, -10px, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, 5px, 0) scaleY(0.985);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,B=(0,s.keyframes)`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  0% {
    opacity: 0;
    transform: translate3d(-3000px, 0, 0) scaleX(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(25px, 0, 0) scaleX(1);
  }

  75% {
    transform: translate3d(-10px, 0, 0) scaleX(0.98);
  }

  90% {
    transform: translate3d(5px, 0, 0) scaleX(0.995);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,q=(0,s.keyframes)`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  from {
    opacity: 0;
    transform: translate3d(3000px, 0, 0) scaleX(3);
  }

  60% {
    opacity: 1;
    transform: translate3d(-25px, 0, 0) scaleX(1);
  }

  75% {
    transform: translate3d(10px, 0, 0) scaleX(0.98);
  }

  90% {
    transform: translate3d(-5px, 0, 0) scaleX(0.995);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,Y=(0,s.keyframes)`
  from,
  60%,
  75%,
  90%,
  to {
    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);
  }

  from {
    opacity: 0;
    transform: translate3d(0, 3000px, 0) scaleY(5);
  }

  60% {
    opacity: 1;
    transform: translate3d(0, -20px, 0) scaleY(0.9);
  }

  75% {
    transform: translate3d(0, 10px, 0) scaleY(0.95);
  }

  90% {
    transform: translate3d(0, -5px, 0) scaleY(0.985);
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,X=(0,s.keyframes)`
  20% {
    transform: scale3d(0.9, 0.9, 0.9);
  }

  50%,
  55% {
    opacity: 1;
    transform: scale3d(1.1, 1.1, 1.1);
  }

  to {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }
`,U=(0,s.keyframes)`
  20% {
    transform: translate3d(0, 10px, 0) scaleY(0.985);
  }

  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, -20px, 0) scaleY(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0) scaleY(3);
  }
`,Q=(0,s.keyframes)`
  20% {
    opacity: 1;
    transform: translate3d(20px, 0, 0) scaleX(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0) scaleX(2);
  }
`,K=(0,s.keyframes)`
  20% {
    opacity: 1;
    transform: translate3d(-20px, 0, 0) scaleX(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(2000px, 0, 0) scaleX(2);
  }
`,G=(0,s.keyframes)`
  20% {
    transform: translate3d(0, -10px, 0) scaleY(0.985);
  }

  40%,
  45% {
    opacity: 1;
    transform: translate3d(0, 20px, 0) scaleY(0.9);
  }

  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0) scaleY(3);
  }
`,J=e=>{let{direction:t,reverse:r=!1,...n}=e,s=(0,i.useMemo)(()=>(function(e,t){switch(t){case"down":return e?U:V;case"left":return e?Q:B;case"right":return e?K:q;case"up":return e?G:Y;default:return e?X:L}})(r,t),[t,r]);return(0,a.jsx)(D,{keyframes:s,...n})},Z=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
`,ee=(0,s.keyframes)`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, 100%, 0);
  }
`,et=(0,s.keyframes)`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 100%, 0);
  }
`,er=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }
`,en=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, 2000px, 0);
  }
`,ea=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, 0, 0);
  }
`,es=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(-2000px, 0, 0);
  }
`,ei=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 0, 0);
  }
`,eo=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(2000px, 0, 0);
  }
`,el=(0,s.keyframes)`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(-100%, -100%, 0);
  }
`,ec=(0,s.keyframes)`
  from {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }

  to {
    opacity: 0;
    transform: translate3d(100%, -100%, 0);
  }
`,eu=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, -100%, 0);
  }
`,ed=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(0, -2000px, 0);
  }
`,ef=e=>{let{big:t=!1,direction:r,reverse:n=!1,...s}=e,o=(0,i.useMemo)(()=>(function(e,t,r){switch(r){case"bottom-left":return t?ee:j;case"bottom-right":return t?et:T;case"down":return e?t?en:N:t?er:S;case"left":return e?t?es:C:t?ea:_;case"right":return e?t?eo:E:t?ei:$;case"top-left":return t?el:z;case"top-right":return t?ec:M;case"up":return e?t?ed:I:t?eu:O;default:return t?Z:k}})(t,n,r),[t,r,n]);return(0,a.jsx)(D,{keyframes:o,...s})},em=(0,s.keyframes)`
  from {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, -360deg);
    animation-timing-function: ease-out;
  }

  40% {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px)
      rotate3d(0, 1, 0, -190deg);
    animation-timing-function: ease-out;
  }

  50% {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 150px)
      rotate3d(0, 1, 0, -170deg);
    animation-timing-function: ease-in;
  }

  80% {
    transform: perspective(400px) scale3d(0.95, 0.95, 0.95) translate3d(0, 0, 0)
      rotate3d(0, 1, 0, 0deg);
    animation-timing-function: ease-in;
  }

  to {
    transform: perspective(400px) scale3d(1, 1, 1) translate3d(0, 0, 0) rotate3d(0, 1, 0, 0deg);
    animation-timing-function: ease-in;
  }
`,ep=(0,s.keyframes)`
  from {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }

  40% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    animation-timing-function: ease-in;
  }

  60% {
    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);
    opacity: 1;
  }

  80% {
    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);
  }

  to {
    transform: perspective(400px);
  }
`,eh=(0,s.keyframes)`
  from {
    transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
    animation-timing-function: ease-in;
    opacity: 0;
  }

  40% {
    transform: perspective(400px) rotate3d(0, 1, 0, -20deg);
    animation-timing-function: ease-in;
  }

  60% {
    transform: perspective(400px) rotate3d(0, 1, 0, 10deg);
    opacity: 1;
  }

  80% {
    transform: perspective(400px) rotate3d(0, 1, 0, -5deg);
  }

  to {
    transform: perspective(400px);
  }
`,ex=(0,s.keyframes)`
  from {
    transform: perspective(400px);
  }

  30% {
    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);
    opacity: 1;
  }

  to {
    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);
    opacity: 0;
  }
`,eg=(0,s.keyframes)`
  from {
    transform: perspective(400px);
  }

  30% {
    transform: perspective(400px) rotate3d(0, 1, 0, -15deg);
    opacity: 1;
  }

  to {
    transform: perspective(400px) rotate3d(0, 1, 0, 90deg);
    opacity: 0;
  }
`,ey={backfaceVisibility:"visible"},ev=e=>{let{direction:t,reverse:r=!1,style:n,...s}=e,o=(0,i.useMemo)(()=>(function(e,t){switch(t){case"horizontal":return e?ex:ep;case"vertical":return e?eg:eh;default:return em}})(r,t),[t,r]);return(0,a.jsx)(D,{keyframes:o,style:Object.assign({},n,ey),...s})},eb=(0,s.keyframes)`
  0% {
    animation-timing-function: ease-in-out;
  }

  20%,
  60% {
    transform: rotate3d(0, 0, 1, 80deg);
    animation-timing-function: ease-in-out;
  }

  40%,
  80% {
    transform: rotate3d(0, 0, 1, 60deg);
    animation-timing-function: ease-in-out;
    opacity: 1;
  }

  to {
    transform: translate3d(0, 700px, 0);
    opacity: 0;
  }
`,ew=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: scale(0.1) rotate(30deg);
    transform-origin: center bottom;
  }

  50% {
    transform: rotate(-10deg);
  }

  70% {
    transform: rotate(3deg);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
`,ek=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: translate3d(-100%, 0, 0) rotate3d(0, 0, 1, -120deg);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
`,ej=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
    transform: translate3d(100%, 0, 0) rotate3d(0, 0, 1, 120deg);
  }
`,eT={transformOrigin:"top left"},eS=e=>{let{style:t,...r}=e;return(0,a.jsx)(D,{keyframes:eb,style:Object.assign({},t,eT),...r})},eN=e=>(0,a.jsx)(D,{keyframes:ew,...e}),e_=e=>{let{reverse:t=!1,...r}=e,n=(0,i.useMemo)(()=>t?ej:ek,[t]);return(0,a.jsx)(D,{keyframes:n,...r})},eC=(0,s.keyframes)`
  from {
    transform: rotate3d(0, 0, 1, -200deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,e$=(0,s.keyframes)`
  from {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,eE=(0,s.keyframes)`
  from {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,ez=(0,s.keyframes)`
  from {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,eM=(0,s.keyframes)`
  from {
    transform: rotate3d(0, 0, 1, -90deg);
    opacity: 0;
  }

  to {
    transform: translate3d(0, 0, 0);
    opacity: 1;
  }
`,eO=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 200deg);
    opacity: 0;
  }
`,eI=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 45deg);
    opacity: 0;
  }
`,eH=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }
`,eF=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, -45deg);
    opacity: 0;
  }
`,eD=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  to {
    transform: rotate3d(0, 0, 1, 90deg);
    opacity: 0;
  }
`,eP=e=>{let{direction:t,reverse:r=!1,style:n,...s}=e,[o,l]=(0,i.useMemo)(()=>(function(e,t){switch(t){case"bottom-left":return e?[eI,{transformOrigin:"left bottom"}]:[e$,{transformOrigin:"left bottom"}];case"bottom-right":return e?[eH,{transformOrigin:"right bottom"}]:[eE,{transformOrigin:"right bottom"}];case"top-left":return e?[eF,{transformOrigin:"left bottom"}]:[ez,{transformOrigin:"left bottom"}];case"top-right":return e?[eD,{transformOrigin:"right bottom"}]:[eM,{transformOrigin:"right bottom"}];default:return e?[eO,{transformOrigin:"center"}]:[eC,{transformOrigin:"center"}]}})(r,t),[t,r]);return(0,a.jsx)(D,{keyframes:o,style:Object.assign({},n,l),...s})},eR=(0,s.keyframes)`
  from {
    transform: translate3d(0, -100%, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,eW=(0,s.keyframes)`
  from {
    transform: translate3d(-100%, 0, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,eA=(0,s.keyframes)`
  from {
    transform: translate3d(100%, 0, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,eL=(0,s.keyframes)`
  from {
    transform: translate3d(0, 100%, 0);
    visibility: visible;
  }

  to {
    transform: translate3d(0, 0, 0);
  }
`,eV=(0,s.keyframes)`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(0, 100%, 0);
  }
`,eB=(0,s.keyframes)`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(-100%, 0, 0);
  }
`,eq=(0,s.keyframes)`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(100%, 0, 0);
  }
`,eY=(0,s.keyframes)`
  from {
    transform: translate3d(0, 0, 0);
  }

  to {
    visibility: hidden;
    transform: translate3d(0, -100%, 0);
  }
`,eX=e=>{let{direction:t,reverse:r=!1,...n}=e,s=(0,i.useMemo)(()=>(function(e,t){switch(t){case"down":return e?eV:eR;case"right":return e?eq:eA;case"up":return e?eY:eL;default:return e?eB:eW}})(r,t),[t,r]);return(0,a.jsx)(D,{keyframes:s,...n})},eU=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  50% {
    opacity: 1;
  }
`,eQ=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, -1000px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,eK=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(-1000px, 0, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(10px, 0, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,eG=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(1000px, 0, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(-10px, 0, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,eJ=(0,s.keyframes)`
  from {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, 1000px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  60% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,eZ=(0,s.keyframes)`
  from {
    opacity: 1;
  }

  50% {
    opacity: 0;
    transform: scale3d(0.3, 0.3, 0.3);
  }

  to {
    opacity: 0;
  }
`,e0=(0,s.keyframes)`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, -60px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  to {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, 2000px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,e1=(0,s.keyframes)`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(42px, 0, 0);
  }

  to {
    opacity: 0;
    transform: scale(0.1) translate3d(-2000px, 0, 0);
  }
`,e5=(0,s.keyframes)`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(-42px, 0, 0);
  }

  to {
    opacity: 0;
    transform: scale(0.1) translate3d(2000px, 0, 0);
  }
`,e3=(0,s.keyframes)`
  40% {
    opacity: 1;
    transform: scale3d(0.475, 0.475, 0.475) translate3d(0, 60px, 0);
    animation-timing-function: cubic-bezier(0.55, 0.055, 0.675, 0.19);
  }

  to {
    opacity: 0;
    transform: scale3d(0.1, 0.1, 0.1) translate3d(0, -2000px, 0);
    animation-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1);
  }
`,e2=e=>{let{direction:t,reverse:r=!1,...n}=e,s=(0,i.useMemo)(()=>(function(e,t){switch(t){case"down":return e?e0:eQ;case"left":return e?e1:eK;case"right":return e?e5:eG;case"up":return e?e3:eJ;default:return e?eZ:eU}})(r,t),[t,r]);return(0,a.jsx)(D,{keyframes:s,...n})}},{"@emotion/react/jsx-runtime":"iohi4","@emotion/react":"94WAi",react:"329PG","react-intersection-observer":"6rxx7","react-is":"a48yr","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],iohi4:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"Fragment",()=>i),n.export(r,"jsx",()=>o),n.export(r,"jsxs",()=>l);var a=e("react/jsx-runtime"),s=e("../../dist/emotion-element-d59e098f.esm.js");e("react"),e("@emotion/cache"),e("@babel/runtime/helpers/extends"),e("@emotion/weak-memoize"),e("../../_isolated-hnrs/dist/emotion-react-_isolated-hnrs.esm.js"),e("hoist-non-react-statics"),e("@emotion/utils"),e("@emotion/serialize"),e("@emotion/use-insertion-effect-with-fallbacks");var i=a.Fragment,o=function(e,t,r){return(0,s.h).call(t,"css")?a.jsx(s.E,(0,s.c)(e,t),r):a.jsx(e,t,r)},l=function(e,t,r){return(0,s.h).call(t,"css")?a.jsxs(s.E,(0,s.c)(e,t),r):a.jsxs(e,t,r)}},{"react/jsx-runtime":"8iOxN","../../dist/emotion-element-d59e098f.esm.js":"3iwYS",react:"329PG","@emotion/cache":"jTQMW","@babel/runtime/helpers/extends":"iV1vw","@emotion/weak-memoize":"AYRdC","../../_isolated-hnrs/dist/emotion-react-_isolated-hnrs.esm.js":"7YYyC","hoist-non-react-statics":"kXlxi","@emotion/utils":"jwD9z","@emotion/serialize":"gQEsf","@emotion/use-insertion-effect-with-fallbacks":"lsbEw","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"3iwYS":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"C",()=>v),n.export(r,"E",()=>z),n.export(r,"T",()=>k),n.export(r,"_",()=>b),n.export(r,"a",()=>x),n.export(r,"b",()=>S),n.export(r,"c",()=>$),n.export(r,"d",()=>N),n.export(r,"h",()=>_),n.export(r,"i",()=>g),n.export(r,"u",()=>j),n.export(r,"w",()=>w);var a=e("react"),s=e("@emotion/cache"),i=n.interopDefault(s),o=e("@babel/runtime/helpers/esm/extends"),l=n.interopDefault(o),c=e("@emotion/weak-memoize"),u=n.interopDefault(c),d=e("../_isolated-hnrs/dist/emotion-react-_isolated-hnrs.esm.js"),f=n.interopDefault(d),m=e("@emotion/utils"),p=e("@emotion/serialize"),h=e("@emotion/use-insertion-effect-with-fallbacks"),x=!1,g="undefined"!=typeof document,y=a.createContext("undefined"!=typeof HTMLElement?(0,i.default)({key:"css"}):null),v=y.Provider,b=function(){return(0,a.useContext)(y)},w=function(e){return(0,a.forwardRef)(function(t,r){return e(t,(0,a.useContext)(y),r)})};g||(w=function(e){return function(t){var r=(0,a.useContext)(y);return null===r?(r=(0,i.default)({key:"css"}),a.createElement(y.Provider,{value:r},e(t,r))):e(t,r)}});var k=a.createContext({}),j=function(){return a.useContext(k)},T=(0,u.default)(function(e){return(0,u.default)(function(t){return"function"==typeof t?t(e):(0,l.default)({},e,t)})}),S=function(e){var t=a.useContext(k);return e.theme!==t&&(t=T(t)(e.theme)),a.createElement(k.Provider,{value:t},e.children)};function N(e){var t=e.displayName||e.name||"Component",r=a.forwardRef(function(t,r){var n=a.useContext(k);return a.createElement(e,(0,l.default)({theme:n,ref:r},t))});return r.displayName="WithTheme("+t+")",(0,f.default)(r,e)}var _={}.hasOwnProperty,C="__EMOTION_TYPE_PLEASE_DO_NOT_USE__",$=function(e,t){var r={};for(var n in t)_.call(t,n)&&(r[n]=t[n]);return r[C]=e,r},E=function(e){var t=e.cache,r=e.serialized,n=e.isStringTag;(0,m.registerStyles)(t,r,n);var s=(0,h.useInsertionEffectAlwaysWithSyncFallback)(function(){return(0,m.insertStyles)(t,r,n)});if(!g&&void 0!==s){for(var i,o=r.name,l=r.next;void 0!==l;)o+=" "+l.name,l=l.next;return a.createElement("style",((i={})["data-emotion"]=t.key+" "+o,i.dangerouslySetInnerHTML={__html:s},i.nonce=t.sheet.nonce,i))}return null},z=w(function(e,t,r){var n=e.css;"string"==typeof n&&void 0!==t.registered[n]&&(n=t.registered[n]);var s=e[C],i=[n],o="";"string"==typeof e.className?o=(0,m.getRegisteredStyles)(t.registered,i,e.className):null!=e.className&&(o=e.className+" ");var l=(0,p.serializeStyles)(i,void 0,a.useContext(k));o+=t.key+"-"+l.name;var c={};for(var u in e)_.call(e,u)&&"css"!==u&&u!==C&&!x&&(c[u]=e[u]);return c.className=o,r&&(c.ref=r),a.createElement(a.Fragment,null,a.createElement(E,{cache:t,serialized:l,isStringTag:"string"==typeof s}),a.createElement(s,c))})},{react:"329PG","@emotion/cache":"jTQMW","@babel/runtime/helpers/esm/extends":"jHbzN","@emotion/weak-memoize":"AYRdC","../_isolated-hnrs/dist/emotion-react-_isolated-hnrs.esm.js":"7YYyC","@emotion/utils":"jwD9z","@emotion/serialize":"gQEsf","@emotion/use-insertion-effect-with-fallbacks":"lsbEw","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],jTQMW:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"default",()=>y);var a=e("@emotion/sheet"),s=e("stylis"),i=e("@emotion/weak-memoize"),o=n.interopDefault(i),l=e("@emotion/memoize"),c=n.interopDefault(l),u="undefined"!=typeof document,d=function(e,t,r){for(var n=0,a=0;n=a,a=(0,s.peek)(),38===n&&12===a&&(t[r]=1),!(0,s.token)(a);)(0,s.next)();return(0,s.slice)(e,s.position)},f=function(e,t){var r=-1,n=44;do switch((0,s.token)(n)){case 0:38===n&&12===(0,s.peek)()&&(t[r]=1),e[r]+=d(s.position-1,t,r);break;case 2:e[r]+=(0,s.delimit)(n);break;case 4:if(44===n){e[++r]=58===(0,s.peek)()?"&\f":"",t[r]=e[r].length;break}default:e[r]+=(0,s.from)(n)}while(n=(0,s.next)())return e},m=new WeakMap,p=function(e){if("rule"===e.type&&e.parent&&!(e.length<1)){for(var t=e.value,r=e.parent,n=e.column===r.column&&e.line===r.line;"rule"!==r.type;)if(!(r=r.parent))return;if((1!==e.props.length||58===t.charCodeAt(0)||m.get(r))&&!n){m.set(e,!0);for(var a=[],i=(0,s.dealloc)(f((0,s.alloc)(t),a)),o=r.props,l=0,c=0;l<i.length;l++)for(var u=0;u<o.length;u++,c++)e.props[c]=a[l]?i[l].replace(/&\f/g,o[u]):o[u]+" "+i[l]}}},h=function(e){if("decl"===e.type){var t=e.value;108===t.charCodeAt(0)&&98===t.charCodeAt(2)&&(e.return="",e.value="")}},x=u?void 0:(0,o.default)(function(){return(0,c.default)(function(){return{}})}),g=[function(e,t,r,n){if(e.length>-1&&!e.return)switch(e.type){case s.DECLARATION:e.return=function e(t,r){switch((0,s.hash)(t,r)){case 5103:return s.WEBKIT+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return s.WEBKIT+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return s.WEBKIT+t+s.MOZ+t+s.MS+t+t;case 6828:case 4268:return s.WEBKIT+t+s.MS+t+t;case 6165:return s.WEBKIT+t+s.MS+"flex-"+t+t;case 5187:return s.WEBKIT+t+(0,s.replace)(t,/(\w+).+(:[^]+)/,s.WEBKIT+"box-$1$2"+s.MS+"flex-$1$2")+t;case 5443:return s.WEBKIT+t+s.MS+"flex-item-"+(0,s.replace)(t,/flex-|-self/,"")+t;case 4675:return s.WEBKIT+t+s.MS+"flex-line-pack"+(0,s.replace)(t,/align-content|flex-|-self/,"")+t;case 5548:return s.WEBKIT+t+s.MS+(0,s.replace)(t,"shrink","negative")+t;case 5292:return s.WEBKIT+t+s.MS+(0,s.replace)(t,"basis","preferred-size")+t;case 6060:return s.WEBKIT+"box-"+(0,s.replace)(t,"-grow","")+s.WEBKIT+t+s.MS+(0,s.replace)(t,"grow","positive")+t;case 4554:return s.WEBKIT+(0,s.replace)(t,/([^-])(transform)/g,"$1"+s.WEBKIT+"$2")+t;case 6187:return(0,s.replace)((0,s.replace)((0,s.replace)(t,/(zoom-|grab)/,s.WEBKIT+"$1"),/(image-set)/,s.WEBKIT+"$1"),t,"")+t;case 5495:case 3959:return(0,s.replace)(t,/(image-set\([^]*)/,s.WEBKIT+"$1$`$1");case 4968:return(0,s.replace)((0,s.replace)(t,/(.+:)(flex-)?(.*)/,s.WEBKIT+"box-pack:$3"+s.MS+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+s.WEBKIT+t+t;case 4095:case 3583:case 4068:case 2532:return(0,s.replace)(t,/(.+)-inline(.+)/,s.WEBKIT+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if((0,s.strlen)(t)-1-r>6)switch((0,s.charat)(t,r+1)){case 109:if(45!==(0,s.charat)(t,r+4))break;case 102:return(0,s.replace)(t,/(.+:)(.+)-([^]+)/,"$1"+s.WEBKIT+"$2-$3$1"+s.MOZ+(108==(0,s.charat)(t,r+3)?"$3":"$2-$3"))+t;case 115:return~(0,s.indexof)(t,"stretch")?e((0,s.replace)(t,"stretch","fill-available"),r)+t:t}break;case 4949:if(115!==(0,s.charat)(t,r+1))break;case 6444:switch((0,s.charat)(t,(0,s.strlen)(t)-3-(~(0,s.indexof)(t,"!important")&&10))){case 107:return(0,s.replace)(t,":",":"+s.WEBKIT)+t;case 101:return(0,s.replace)(t,/(.+:)([^;!]+)(;|!.+)?/,"$1"+s.WEBKIT+(45===(0,s.charat)(t,14)?"inline-":"")+"box$3$1"+s.WEBKIT+"$2$3$1"+s.MS+"$2box$3")+t}break;case 5936:switch((0,s.charat)(t,r+11)){case 114:return s.WEBKIT+t+s.MS+(0,s.replace)(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return s.WEBKIT+t+s.MS+(0,s.replace)(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return s.WEBKIT+t+s.MS+(0,s.replace)(t,/[svh]\w+-[tblr]{2}/,"lr")+t}return s.WEBKIT+t+s.MS+t+t}return t}(e.value,e.length);break;case s.KEYFRAMES:return(0,s.serialize)([(0,s.copy)(e,{value:(0,s.replace)(e.value,"@","@"+s.WEBKIT)})],n);case s.RULESET:if(e.length)return(0,s.combine)(e.props,function(t){switch((0,s.match)(t,/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":return(0,s.serialize)([(0,s.copy)(e,{props:[(0,s.replace)(t,/:(read-\w+)/,":"+s.MOZ+"$1")]})],n);case"::placeholder":return(0,s.serialize)([(0,s.copy)(e,{props:[(0,s.replace)(t,/:(plac\w+)/,":"+s.WEBKIT+"input-$1")]}),(0,s.copy)(e,{props:[(0,s.replace)(t,/:(plac\w+)/,":"+s.MOZ+"$1")]}),(0,s.copy)(e,{props:[(0,s.replace)(t,/:(plac\w+)/,s.MS+"input-$1")]})],n)}return""})}}],y=function(e){var t=e.key;if(u&&"css"===t){var r=document.querySelectorAll("style[data-emotion]:not([data-s])");Array.prototype.forEach.call(r,function(e){-1!==e.getAttribute("data-emotion").indexOf(" ")&&(document.head.appendChild(e),e.setAttribute("data-s",""))})}var n=e.stylisPlugins||g,i={},o=[];u&&(y=e.container||document.head,Array.prototype.forEach.call(document.querySelectorAll('style[data-emotion^="'+t+' "]'),function(e){for(var t=e.getAttribute("data-emotion").split(" "),r=1;r<t.length;r++)i[t[r]]=!0;o.push(e)}));var l=[p,h];if(x){var c=[s.stringify],d=(0,s.middleware)(l.concat(n,c)),f=x(n)(t),m=function(e,t){var r,n=t.name;return void 0===f[n]&&(f[n]=(r=e?e+"{"+t.styles+"}":t.styles,(0,s.serialize)((0,s.compile)(r),d))),f[n]};v=function(e,t,r,n){var a=t.name,s=m(e,t);return void 0===j.compat?(n&&(j.inserted[a]=!0),s):n?void(j.inserted[a]=s):s}}else{var y,v,b,w=[s.stringify,(0,s.rulesheet)(function(e){b.insert(e)})],k=(0,s.middleware)(l.concat(n,w));v=function(e,t,r,n){var a;b=r,a=e?e+"{"+t.styles+"}":t.styles,(0,s.serialize)((0,s.compile)(a),k),n&&(j.inserted[t.name]=!0)}}var j={key:t,sheet:new a.StyleSheet({key:t,container:y,nonce:e.nonce,speedy:e.speedy,prepend:e.prepend,insertionPoint:e.insertionPoint}),nonce:e.nonce,inserted:i,registered:{},insert:v};return j.sheet.hydrate(o),j}},{"@emotion/sheet":"5kUMS",stylis:"8gGa2","@emotion/weak-memoize":"AYRdC","@emotion/memoize":"df6IB","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"5kUMS":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"StyleSheet",()=>StyleSheet);var StyleSheet=function(){function StyleSheet(e){var t=this;this._insertTag=function(e){var r;r=0===t.tags.length?t.insertionPoint?t.insertionPoint.nextSibling:t.prepend?t.container.firstChild:t.before:t.tags[t.tags.length-1].nextSibling,t.container.insertBefore(e,r),t.tags.push(e)},this.isSpeedy=void 0===e.speedy||e.speedy,this.tags=[],this.ctr=0,this.nonce=e.nonce,this.key=e.key,this.container=e.container,this.prepend=e.prepend,this.insertionPoint=e.insertionPoint,this.before=null}var e=StyleSheet.prototype;return e.hydrate=function(e){e.forEach(this._insertTag)},e.insert=function(e){if(this.ctr%(this.isSpeedy?65e3:1)==0){var t;this._insertTag(((t=document.createElement("style")).setAttribute("data-emotion",this.key),void 0!==this.nonce&&t.setAttribute("nonce",this.nonce),t.appendChild(document.createTextNode("")),t.setAttribute("data-s",""),t))}var r=this.tags[this.tags.length-1];if(this.isSpeedy){var n=function(e){if(e.sheet)return e.sheet;for(var t=0;t<document.styleSheets.length;t++)if(document.styleSheets[t].ownerNode===e)return document.styleSheets[t]}(r);try{n.insertRule(e,n.cssRules.length)}catch(e){}}else r.appendChild(document.createTextNode(e));this.ctr++},e.flush=function(){this.tags.forEach(function(e){var t;return null==(t=e.parentNode)?void 0:t.removeChild(e)}),this.tags=[],this.ctr=0},StyleSheet}()},{"@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"8gGa2":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"CHARSET",()=>m),n.export(r,"COMMENT",()=>o),n.export(r,"COUNTER_STYLE",()=>b),n.export(r,"DECLARATION",()=>c),n.export(r,"DOCUMENT",()=>x),n.export(r,"FONT_FACE",()=>v),n.export(r,"FONT_FEATURE_VALUES",()=>w),n.export(r,"IMPORT",()=>f),n.export(r,"KEYFRAMES",()=>y),n.export(r,"LAYER",()=>k),n.export(r,"MEDIA",()=>d),n.export(r,"MOZ",()=>s),n.export(r,"MS",()=>a),n.export(r,"NAMESPACE",()=>g),n.export(r,"PAGE",()=>u),n.export(r,"RULESET",()=>l),n.export(r,"SUPPORTS",()=>h),n.export(r,"VIEWPORT",()=>p),n.export(r,"WEBKIT",()=>i),n.export(r,"abs",()=>j),n.export(r,"alloc",()=>J),n.export(r,"append",()=>H),n.export(r,"assign",()=>S),n.export(r,"caret",()=>Q),n.export(r,"char",()=>q),n.export(r,"character",()=>A),n.export(r,"characters",()=>L),n.export(r,"charat",()=>z),n.export(r,"column",()=>P),n.export(r,"combine",()=>F),n.export(r,"comment",()=>ed),n.export(r,"commenter",()=>ei),n.export(r,"compile",()=>el),n.export(r,"copy",()=>B),n.export(r,"dealloc",()=>Z),n.export(r,"declaration",()=>ef),n.export(r,"delimit",()=>ee),n.export(r,"delimiter",()=>es),n.export(r,"escaping",()=>ea),n.export(r,"from",()=>T),n.export(r,"hash",()=>N),n.export(r,"identifier",()=>eo),n.export(r,"indexof",()=>E),n.export(r,"length",()=>R),n.export(r,"line",()=>D),n.export(r,"match",()=>C),n.export(r,"middleware",()=>ex),n.export(r,"namespace",()=>ev),n.export(r,"next",()=>X),n.export(r,"node",()=>V),n.export(r,"parse",()=>ec),n.export(r,"peek",()=>U),n.export(r,"position",()=>W),n.export(r,"prefix",()=>em),n.export(r,"prefixer",()=>ey),n.export(r,"prev",()=>Y),n.export(r,"replace",()=>$),n.export(r,"ruleset",()=>eu),n.export(r,"rulesheet",()=>eg),n.export(r,"serialize",()=>ep),n.export(r,"sizeof",()=>I),n.export(r,"slice",()=>K),n.export(r,"stringify",()=>eh),n.export(r,"strlen",()=>O),n.export(r,"substr",()=>M),n.export(r,"token",()=>G),n.export(r,"tokenize",()=>et),n.export(r,"tokenizer",()=>en),n.export(r,"trim",()=>_),n.export(r,"whitespace",()=>er);var a="-ms-",s="-moz-",i="-webkit-",o="comm",l="rule",c="decl",u="@page",d="@media",f="@import",m="@charset",p="@viewport",h="@supports",x="@document",g="@namespace",y="@keyframes",v="@font-face",b="@counter-style",w="@font-feature-values",k="@layer",j=Math.abs,T=String.fromCharCode,S=Object.assign;function N(e,t){return 45^z(e,0)?(((t<<2^z(e,0))<<2^z(e,1))<<2^z(e,2))<<2^z(e,3):0}function _(e){return e.trim()}function C(e,t){return(e=t.exec(e))?e[0]:e}function $(e,t,r){return e.replace(t,r)}function E(e,t){return e.indexOf(t)}function z(e,t){return 0|e.charCodeAt(t)}function M(e,t,r){return e.slice(t,r)}function O(e){return e.length}function I(e){return e.length}function H(e,t){return t.push(e),e}function F(e,t){return e.map(t).join("")}var D=1,P=1,R=0,W=0,A=0,L="";function V(e,t,r,n,a,s,i){return{value:e,root:t,parent:r,type:n,props:a,children:s,line:D,column:P,length:i,return:""}}function B(e,t){return S(V("",null,null,"",null,null,0),e,{length:-e.length},t)}function q(){return A}function Y(){return A=W>0?z(L,--W):0,P--,10===A&&(P=1,D--),A}function X(){return A=W<R?z(L,W++):0,P++,10===A&&(P=1,D++),A}function U(){return z(L,W)}function Q(){return W}function K(e,t){return M(L,e,t)}function G(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function J(e){return D=P=1,R=O(L=e),W=0,[]}function Z(e){return L="",e}function ee(e){return _(K(W-1,es(91===e?e+2:40===e?e+1:e)))}function et(e){return Z(en(J(e)))}function er(e){for(;A=U();)if(A<33)X();else break;return G(e)>2||G(A)>3?"":" "}function en(e){for(;X();)switch(G(A)){case 0:H(eo(W-1),e);break;case 2:H(ee(A),e);break;default:H(T(A),e)}return e}function ea(e,t){for(;--t&&X()&&!(A<48)&&!(A>102)&&(!(A>57)||!(A<65))&&(!(A>70)||!(A<97)););return K(e,W+(t<6&&32==U()&&32==X()))}function es(e){for(;X();)switch(A){case e:return W;case 34:case 39:34!==e&&39!==e&&es(A);break;case 40:41===e&&es(e);break;case 92:X()}return W}function ei(e,t){for(;X();)if(e+A===57)break;else if(e+A===84&&47===U())break;return"/*"+K(t,W-1)+"*"+T(47===e?e:X())}function eo(e){for(;!G(U());)X();return K(e,W)}function el(e){return Z(ec("",null,null,null,[""],e=J(e),0,[0],e))}function ec(e,t,r,n,a,s,i,o,l){for(var c=0,u=0,d=i,f=0,m=0,p=0,h=1,x=1,g=1,y=0,v="",b=a,w=s,k=n,j=v;x;)switch(p=y,y=X()){case 40:if(108!=p&&58==z(j,d-1)){-1!=E(j+=$(ee(y),"&","&\f"),"&\f")&&(g=-1);break}case 34:case 39:case 91:j+=ee(y);break;case 9:case 10:case 13:case 32:j+=er(p);break;case 92:j+=ea(W-1,7);continue;case 47:switch(U()){case 42:case 47:H(ed(ei(X(),W),t,r),l);break;default:j+="/"}break;case 123*h:o[c++]=O(j)*g;case 125*h:case 59:case 0:switch(y){case 0:case 125:x=0;case 59+u:-1==g&&(j=$(j,/\f/g,"")),m>0&&O(j)-d&&H(m>32?ef(j+";",n,r,d-1):ef($(j," ","")+";",n,r,d-2),l);break;case 59:j+=";";default:if(H(k=eu(j,t,r,c,u,a,o,v,b=[],w=[],d),s),123===y){if(0===u)ec(j,t,k,k,b,s,d,o,w);else switch(99===f&&110===z(j,3)?100:f){case 100:case 108:case 109:case 115:ec(e,k,k,n&&H(eu(e,k,k,0,0,a,o,v,a,b=[],d),w),a,w,d,o,n?b:w);break;default:ec(j,k,k,k,[""],w,0,o,w)}}}c=u=m=0,h=g=1,v=j="",d=i;break;case 58:d=1+O(j),m=p;default:if(h<1){if(123==y)--h;else if(125==y&&0==h++&&125==Y())continue}switch(j+=T(y),y*h){case 38:g=u>0?1:(j+="\f",-1);break;case 44:o[c++]=(O(j)-1)*g,g=1;break;case 64:45===U()&&(j+=ee(X())),f=U(),u=d=O(v=j+=eo(W)),y++;break;case 45:45===p&&2==O(j)&&(h=0)}}return s}function eu(e,t,r,n,a,s,i,o,c,u,d){for(var f=a-1,m=0===a?s:[""],p=I(m),h=0,x=0,g=0;h<n;++h)for(var y=0,v=M(e,f+1,f=j(x=i[h])),b=e;y<p;++y)(b=_(x>0?m[y]+" "+v:$(v,/&\f/g,m[y])))&&(c[g++]=b);return V(e,t,r,0===a?l:o,c,u,d)}function ed(e,t,r){return V(e,t,r,o,T(A),M(e,2,-2),0)}function ef(e,t,r,n){return V(e,t,r,c,M(e,0,n),M(e,n+1,-1),n)}function em(e,t,r){switch(N(e,t)){case 5103:return i+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return i+e+e;case 4789:return s+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return i+e+s+e+a+e+e;case 5936:switch(z(e,t+11)){case 114:return i+e+a+$(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return i+e+a+$(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return i+e+a+$(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return i+e+a+e+e;case 6165:return i+e+a+"flex-"+e+e;case 5187:return i+e+$(e,/(\w+).+(:[^]+)/,i+"box-$1$2"+a+"flex-$1$2")+e;case 5443:return i+e+a+"flex-item-"+$(e,/flex-|-self/g,"")+(C(e,/flex-|baseline/)?"":a+"grid-row-"+$(e,/flex-|-self/g,""))+e;case 4675:return i+e+a+"flex-line-pack"+$(e,/align-content|flex-|-self/g,"")+e;case 5548:return i+e+a+$(e,"shrink","negative")+e;case 5292:return i+e+a+$(e,"basis","preferred-size")+e;case 6060:return i+"box-"+$(e,"-grow","")+i+e+a+$(e,"grow","positive")+e;case 4554:return i+$(e,/([^-])(transform)/g,"$1"+i+"$2")+e;case 6187:return $($($(e,/(zoom-|grab)/,i+"$1"),/(image-set)/,i+"$1"),e,"")+e;case 5495:case 3959:return $(e,/(image-set\([^]*)/,i+"$1$`$1");case 4968:return $($(e,/(.+:)(flex-)?(.*)/,i+"box-pack:$3"+a+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+i+e+e;case 4200:if(!C(e,/flex-|baseline/))return a+"grid-column-align"+M(e,t)+e;break;case 2592:case 3360:return a+$(e,"template-","")+e;case 4384:case 3616:if(r&&r.some(function(e,r){return t=r,C(e.props,/grid-\w+-end/)}))return~E(e+(r=r[t].value),"span")?e:a+$(e,"-start","")+e+a+"grid-row-span:"+(~E(r,"span")?C(r,/\d+/):+C(r,/\d+/)-+C(e,/\d+/))+";";return a+$(e,"-start","")+e;case 4896:case 4128:return r&&r.some(function(e){return C(e.props,/grid-\w+-start/)})?e:a+$($(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return $(e,/(.+)-inline(.+)/,i+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(O(e)-1-t>6)switch(z(e,t+1)){case 109:if(45!==z(e,t+4))break;case 102:return $(e,/(.+:)(.+)-([^]+)/,"$1"+i+"$2-$3$1"+s+(108==z(e,t+3)?"$3":"$2-$3"))+e;case 115:return~E(e,"stretch")?em($(e,"stretch","fill-available"),t,r)+e:e}break;case 5152:case 5920:return $(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,r,n,s,i,o,l){return a+r+":"+n+l+(s?a+r+"-span:"+(i?o:+o-+n)+l:"")+e});case 4949:if(121===z(e,t+6))return $(e,":",":"+i)+e;break;case 6444:switch(z(e,45===z(e,14)?18:11)){case 120:return $(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+i+(45===z(e,14)?"inline-":"")+"box$3$1"+i+"$2$3$1"+a+"$2box$3")+e;case 100:return $(e,":",":"+a)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return $(e,"scroll-","scroll-snap-")+e}return e}function ep(e,t){for(var r="",n=I(e),a=0;a<n;a++)r+=t(e[a],a,e,t)||"";return r}function eh(e,t,r,n){switch(e.type){case k:if(e.children.length)break;case f:case c:return e.return=e.return||e.value;case o:return"";case y:return e.return=e.value+"{"+ep(e.children,n)+"}";case l:e.value=e.props.join(",")}return O(r=ep(e.children,n))?e.return=e.value+"{"+r+"}":""}function ex(e){var t=I(e);return function(r,n,a,s){for(var i="",o=0;o<t;o++)i+=e[o](r,n,a,s)||"";return i}}function eg(e){return function(t){!t.root&&(t=t.return)&&e(t)}}function ey(e,t,r,n){if(e.length>-1&&!e.return)switch(e.type){case c:e.return=em(e.value,e.length,r);return;case y:return ep([B(e,{value:$(e.value,"@","@"+i)})],n);case l:if(e.length)return F(e.props,function(t){switch(C(t,/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":return ep([B(e,{props:[$(t,/:(read-\w+)/,":"+s+"$1")]})],n);case"::placeholder":return ep([B(e,{props:[$(t,/:(plac\w+)/,":"+i+"input-$1")]}),B(e,{props:[$(t,/:(plac\w+)/,":"+s+"$1")]}),B(e,{props:[$(t,/:(plac\w+)/,a+"input-$1")]})],n)}return""})}}function ev(e){e.type===l&&(e.props=e.props.map(function(t){return F(et(t),function(t,r,n){switch(z(t,0)){case 12:return M(t,1,O(t));case 0:case 40:case 43:case 62:case 126:return t;case 58:"global"===n[++r]&&(n[r]="",n[++r]="\f"+M(n[r],r=1,-1));case 32:return 1===r?"":t;default:switch(r){case 0:return e=t,I(n)>1?"":t;case r=I(n)-1:case 2:return 2===r?t+e+e:t+e;default:return t}}})}))}},{"@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],AYRdC:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"default",()=>a);var a=function(e){var t=new WeakMap;return function(r){if(t.has(r))return t.get(r);var n=e(r);return t.set(r,n),n}}},{"@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],df6IB:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");function a(e){var t=Object.create(null);return function(r){return void 0===t[r]&&(t[r]=e(r)),t[r]}}n.defineInteropFlag(r),n.export(r,"default",()=>a)},{"@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],jHbzN:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");function a(){return(a=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e}).apply(null,arguments)}n.defineInteropFlag(r),n.export(r,"default",()=>a)},{"@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"7YYyC":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"default",()=>i);var a=e("hoist-non-react-statics"),s=n.interopDefault(a),i=function(e,t){return(0,s.default)(e,t)}},{"hoist-non-react-statics":"kXlxi","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],kXlxi:[function(e,t,r){var n=e("7df4bc870d2e5bf7"),a={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},s={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},i={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},o={};function l(e){return n.isMemo(e)?i:o[e.$$typeof]||a}o[n.ForwardRef]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},o[n.Memo]=i;var c=Object.defineProperty,u=Object.getOwnPropertyNames,d=Object.getOwnPropertySymbols,f=Object.getOwnPropertyDescriptor,m=Object.getPrototypeOf,p=Object.prototype;t.exports=function e(t,r,n){if("string"!=typeof r){if(p){var a=m(r);a&&a!==p&&e(t,a,n)}var i=u(r);d&&(i=i.concat(d(r)));for(var o=l(t),h=l(r),x=0;x<i.length;++x){var g=i[x];if(!s[g]&&!(n&&n[g])&&!(h&&h[g])&&!(o&&o[g])){var y=f(r,g);try{c(t,g,y)}catch(e){}}}}return t}},{"7df4bc870d2e5bf7":"eU9pJ"}],eU9pJ:[function(e,t,r){t.exports=e("cd6bba13903ba57f")},{cd6bba13903ba57f:"a9ZoM"}],a9ZoM:[function(e,t,r){var n="function"==typeof Symbol&&Symbol.for,a=n?Symbol.for("react.element"):60103,s=n?Symbol.for("react.portal"):60106,i=n?Symbol.for("react.fragment"):60107,o=n?Symbol.for("react.strict_mode"):60108,l=n?Symbol.for("react.profiler"):60114,c=n?Symbol.for("react.provider"):60109,u=n?Symbol.for("react.context"):60110,d=n?Symbol.for("react.async_mode"):60111,f=n?Symbol.for("react.concurrent_mode"):60111,m=n?Symbol.for("react.forward_ref"):60112,p=n?Symbol.for("react.suspense"):60113,h=n?Symbol.for("react.suspense_list"):60120,x=n?Symbol.for("react.memo"):60115,g=n?Symbol.for("react.lazy"):60116,y=n?Symbol.for("react.block"):60121,v=n?Symbol.for("react.fundamental"):60117,b=n?Symbol.for("react.responder"):60118,w=n?Symbol.for("react.scope"):60119;function k(e){if("object"==typeof e&&null!==e){var t=e.$$typeof;switch(t){case a:switch(e=e.type){case d:case f:case i:case l:case o:case p:return e;default:switch(e=e&&e.$$typeof){case u:case m:case g:case x:case c:return e;default:return t}}case s:return t}}}function j(e){return k(e)===f}r.AsyncMode=d,r.ConcurrentMode=f,r.ContextConsumer=u,r.ContextProvider=c,r.Element=a,r.ForwardRef=m,r.Fragment=i,r.Lazy=g,r.Memo=x,r.Portal=s,r.Profiler=l,r.StrictMode=o,r.Suspense=p,r.isAsyncMode=function(e){return j(e)||k(e)===d},r.isConcurrentMode=j,r.isContextConsumer=function(e){return k(e)===u},r.isContextProvider=function(e){return k(e)===c},r.isElement=function(e){return"object"==typeof e&&null!==e&&e.$$typeof===a},r.isForwardRef=function(e){return k(e)===m},r.isFragment=function(e){return k(e)===i},r.isLazy=function(e){return k(e)===g},r.isMemo=function(e){return k(e)===x},r.isPortal=function(e){return k(e)===s},r.isProfiler=function(e){return k(e)===l},r.isStrictMode=function(e){return k(e)===o},r.isSuspense=function(e){return k(e)===p},r.isValidElementType=function(e){return"string"==typeof e||"function"==typeof e||e===i||e===f||e===l||e===o||e===p||e===h||"object"==typeof e&&null!==e&&(e.$$typeof===g||e.$$typeof===x||e.$$typeof===c||e.$$typeof===u||e.$$typeof===m||e.$$typeof===v||e.$$typeof===b||e.$$typeof===w||e.$$typeof===y)},r.typeOf=k},{}],jwD9z:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"getRegisteredStyles",()=>s),n.export(r,"insertStyles",()=>o),n.export(r,"registerStyles",()=>i);var a="undefined"!=typeof document;function s(e,t,r){var n="";return r.split(" ").forEach(function(r){void 0!==e[r]?t.push(e[r]+";"):r&&(n+=r+" ")}),n}var i=function(e,t,r){var n=e.key+"-"+t.name;(!1===r||!1===a&&void 0!==e.compat)&&void 0===e.registered[n]&&(e.registered[n]=t.styles)},o=function(e,t,r){i(e,t,r);var n=e.key+"-"+t.name;if(void 0===e.inserted[t.name]){var s="",o=t;do{var l=e.insert(t===o?"."+n:"",o,e.sheet,!0);a||void 0===l||(s+=l),o=o.next}while(void 0!==o)if(!a&&0!==s.length)return s}}},{"@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],gQEsf:[function(e,t,r){var n,a=e("@parcel/transformer-js/src/esmodule-helpers.js");a.defineInteropFlag(r),a.export(r,"serializeStyles",()=>v);var s=e("@emotion/hash"),i=a.interopDefault(s),o=e("@emotion/unitless"),l=a.interopDefault(o),c=e("@emotion/memoize"),u=a.interopDefault(c),d=/[A-Z]|^ms/g,f=/_EMO_([^_]+?)_([^]*?)_EMO_/g,m=function(e){return 45===e.charCodeAt(1)},p=function(e){return null!=e&&"boolean"!=typeof e},h=(0,u.default)(function(e){return m(e)?e:e.replace(d,"-$&").toLowerCase()}),x=function(e,t){switch(e){case"animation":case"animationName":if("string"==typeof t)return t.replace(f,function(e,t,r){return n={name:t,styles:r,next:n},t})}return 1===l.default[e]||m(e)||"number"!=typeof t||0===t?t:t+"px"};function g(e,t,r){if(null==r)return"";if(void 0!==r.__emotion_styles)return r;switch(typeof r){case"boolean":return"";case"object":if(1===r.anim)return n={name:r.name,styles:r.styles,next:n},r.name;if(void 0!==r.styles){var a=r.next;if(void 0!==a)for(;void 0!==a;)n={name:a.name,styles:a.styles,next:n},a=a.next;return r.styles+";"}return function(e,t,r){var n="";if(Array.isArray(r))for(var a=0;a<r.length;a++)n+=g(e,t,r[a])+";";else for(var s in r){var i=r[s];if("object"!=typeof i)null!=t&&void 0!==t[i]?n+=s+"{"+t[i]+"}":p(i)&&(n+=h(s)+":"+x(s,i)+";");else if(Array.isArray(i)&&"string"==typeof i[0]&&(null==t||void 0===t[i[0]]))for(var o=0;o<i.length;o++)p(i[o])&&(n+=h(s)+":"+x(s,i[o])+";");else{var l=g(e,t,i);switch(s){case"animation":case"animationName":n+=h(s)+":"+l+";";break;default:n+=s+"{"+l+"}"}}}return n}(e,t,r);case"function":if(void 0!==e){var s=n,i=r(e);return n=s,g(e,t,i)}}if(null==t)return r;var o=t[r];return void 0!==o?o:r}var y=/label:\s*([^\s;{]+)\s*(;|$)/g;function v(e,t,r){if(1===e.length&&"object"==typeof e[0]&&null!==e[0]&&void 0!==e[0].styles)return e[0];var a,s=!0,o="";n=void 0;var l=e[0];null==l||void 0===l.raw?(s=!1,o+=g(r,t,l)):o+=l[0];for(var c=1;c<e.length;c++)o+=g(r,t,e[c]),s&&(o+=l[c]);y.lastIndex=0;for(var u="";null!==(a=y.exec(o));)u+="-"+a[1];return{name:(0,i.default)(o)+u,styles:o,next:n}}},{"@emotion/hash":"2LGNo","@emotion/unitless":"20YFC","@emotion/memoize":"df6IB","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"2LGNo":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");function a(e){for(var t,r=0,n=0,a=e.length;a>=4;++n,a-=4)t=(65535&(t=255&e.charCodeAt(n)|(255&e.charCodeAt(++n))<<8|(255&e.charCodeAt(++n))<<16|(255&e.charCodeAt(++n))<<24))*1540483477+((t>>>16)*59797<<16),t^=t>>>24,r=(65535&t)*1540483477+((t>>>16)*59797<<16)^(65535&r)*1540483477+((r>>>16)*59797<<16);switch(a){case 3:r^=(255&e.charCodeAt(n+2))<<16;case 2:r^=(255&e.charCodeAt(n+1))<<8;case 1:r^=255&e.charCodeAt(n),r=(65535&r)*1540483477+((r>>>16)*59797<<16)}return r^=r>>>13,(((r=(65535&r)*1540483477+((r>>>16)*59797<<16))^r>>>15)>>>0).toString(36)}n.defineInteropFlag(r),n.export(r,"default",()=>a)},{"@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"20YFC":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"default",()=>a);var a={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1}},{"@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],lsbEw:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"useInsertionEffectAlwaysWithSyncFallback",()=>o),n.export(r,"useInsertionEffectWithLayoutFallback",()=>l);var a=e("react"),s="undefined"!=typeof document,i=!!a.useInsertionEffect&&a.useInsertionEffect,o=s&&i||function(e){return e()},l=i||a.useLayoutEffect},{react:"329PG","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],iV1vw:[function(e,t,r){function n(){return t.exports=n=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)({}).hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},t.exports.__esModule=!0,t.exports.default=t.exports,n.apply(null,arguments)}t.exports=n,t.exports.__esModule=!0,t.exports.default=t.exports},{}],"94WAi":[function(e,t,r){var n,a,s=e("@parcel/transformer-js/src/esmodule-helpers.js");s.defineInteropFlag(r),s.export(r,"CacheProvider",()=>i.C),s.export(r,"ThemeContext",()=>i.T),s.export(r,"ThemeProvider",()=>i.b),s.export(r,"__unsafe_useEmotionCache",()=>i._),s.export(r,"useTheme",()=>i.u),s.export(r,"withEmotionCache",()=>i.w),s.export(r,"withTheme",()=>i.d),s.export(r,"ClassNames",()=>g),s.export(r,"Global",()=>f),s.export(r,"createElement",()=>d),s.export(r,"css",()=>m),s.export(r,"jsx",()=>d),s.export(r,"keyframes",()=>p);var i=e("./emotion-element-d59e098f.esm.js"),o=e("react"),l=e("@emotion/utils"),c=e("@emotion/use-insertion-effect-with-fallbacks"),u=e("@emotion/serialize");e("@emotion/cache"),e("@babel/runtime/helpers/extends"),e("@emotion/weak-memoize"),e("../_isolated-hnrs/dist/emotion-react-_isolated-hnrs.esm.js"),e("hoist-non-react-statics");var d=function(e,t){var r=arguments;if(null==t||!(0,i.h).call(t,"css"))return o.createElement.apply(void 0,r);var n=r.length,a=Array(n);a[0]=i.E,a[1]=(0,i.c)(e,t);for(var s=2;s<n;s++)a[s]=r[s];return o.createElement.apply(null,a)};n=d||(d={}),a||(a=n.JSX||(n.JSX={}));var f=(0,i.w)(function(e,t){var r=e.styles,n=(0,u.serializeStyles)([r],void 0,o.useContext(i.T));if(!i.i){for(var a,s=n.name,d=n.styles,f=n.next;void 0!==f;)s+=" "+f.name,d+=f.styles,f=f.next;var m=!0===t.compat,p=t.insert("",{name:s,styles:d},t.sheet,m);return m?null:o.createElement("style",((a={})["data-emotion"]=t.key+"-global "+s,a.dangerouslySetInnerHTML={__html:p},a.nonce=t.sheet.nonce,a))}var h=o.useRef();return(0,c.useInsertionEffectWithLayoutFallback)(function(){var e=t.key+"-global",r=new t.sheet.constructor({key:e,nonce:t.sheet.nonce,container:t.sheet.container,speedy:t.sheet.isSpeedy}),a=!1,s=document.querySelector('style[data-emotion="'+e+" "+n.name+'"]');return t.sheet.tags.length&&(r.before=t.sheet.tags[0]),null!==s&&(a=!0,s.setAttribute("data-emotion",e),r.hydrate([s])),h.current=[r,a],function(){r.flush()}},[t]),(0,c.useInsertionEffectWithLayoutFallback)(function(){var e=h.current,r=e[0];if(e[1]){e[1]=!1;return}if(void 0!==n.next&&(0,l.insertStyles)(t,n.next,!0),r.tags.length){var a=r.tags[r.tags.length-1].nextElementSibling;r.before=a,r.flush()}t.insert("",n,r,!1)},[t,n.name]),null});function m(){for(var e=arguments.length,t=Array(e),r=0;r<e;r++)t[r]=arguments[r];return(0,u.serializeStyles)(t)}function p(){var e=m.apply(void 0,arguments),t="animation-"+e.name;return{name:t,styles:"@keyframes "+t+"{"+e.styles+"}",anim:1,toString:function(){return"_EMO_"+this.name+"_"+this.styles+"_EMO_"}}}var h=function e(t){for(var r=t.length,n=0,a="";n<r;n++){var s=t[n];if(null!=s){var i=void 0;switch(typeof s){case"boolean":break;case"object":if(Array.isArray(s))i=e(s);else for(var o in i="",s)s[o]&&o&&(i&&(i+=" "),i+=o);break;default:i=s}i&&(a&&(a+=" "),a+=i)}}return a},x=function(e){var t,r=e.cache,n=e.serializedArr,a=(0,c.useInsertionEffectAlwaysWithSyncFallback)(function(){for(var e="",t=0;t<n.length;t++){var a=(0,l.insertStyles)(r,n[t],!1);i.i||void 0===a||(e+=a)}if(!i.i)return e});return i.i||0===a.length?null:o.createElement("style",((t={})["data-emotion"]=r.key+" "+n.map(function(e){return e.name}).join(" "),t.dangerouslySetInnerHTML={__html:a},t.nonce=r.sheet.nonce,t))},g=(0,i.w)(function(e,t){var r=!1,n=[],a=function(){if(r&&i.a)throw Error("css can only be used during render");for(var e=arguments.length,a=Array(e),s=0;s<e;s++)a[s]=arguments[s];var o=(0,u.serializeStyles)(a,t.registered);return n.push(o),(0,l.registerStyles)(t,o,!1),t.key+"-"+o.name},s={css:a,cx:function(){if(r&&i.a)throw Error("cx can only be used during render");for(var e,n,s,o,c=arguments.length,u=Array(c),d=0;d<c;d++)u[d]=arguments[d];return e=t.registered,n=h(u),s=[],o=(0,l.getRegisteredStyles)(e,s,n),s.length<2?n:o+a(s)},theme:o.useContext(i.T)},c=e.children(s);return r=!0,o.createElement(o.Fragment,null,o.createElement(x,{cache:t,serializedArr:n}),c)})},{"./emotion-element-d59e098f.esm.js":"3iwYS",react:"329PG","@emotion/utils":"jwD9z","@emotion/use-insertion-effect-with-fallbacks":"lsbEw","@emotion/serialize":"gQEsf","@emotion/cache":"jTQMW","@babel/runtime/helpers/extends":"iV1vw","@emotion/weak-memoize":"AYRdC","../_isolated-hnrs/dist/emotion-react-_isolated-hnrs.esm.js":"7YYyC","hoist-non-react-statics":"kXlxi","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"6rxx7":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"InView",()=>p),n.export(r,"defaultFallbackInView",()=>f),n.export(r,"observe",()=>m),n.export(r,"useInView",()=>h);var a=e("react"),s=Object.defineProperty,i=(e,t,r)=>t in e?s(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r,o=(e,t,r)=>i(e,"symbol"!=typeof t?t+"":t,r),l=new Map,c=new WeakMap,u=0,d=void 0;function f(e){d=e}function m(e,t,r={},n=d){if(void 0===window.IntersectionObserver&&void 0!==n){let a=e.getBoundingClientRect();return t(n,{isIntersecting:n,target:e,intersectionRatio:"number"==typeof r.threshold?r.threshold:0,time:0,boundingClientRect:a,intersectionRect:a,rootBounds:a}),()=>{}}let{id:a,observer:s,elements:i}=function(e){let t=Object.keys(e).sort().filter(t=>void 0!==e[t]).map(t=>{var r;return`${t}_${"root"===t?(r=e.root)?(c.has(r)||(u+=1,c.set(r,u.toString())),c.get(r)):"0":e[t]}`}).toString(),r=l.get(t);if(!r){let n;let a=new Map,s=new IntersectionObserver(t=>{t.forEach(t=>{var r;let s=t.isIntersecting&&n.some(e=>t.intersectionRatio>=e);e.trackVisibility&&void 0===t.isVisible&&(t.isVisible=s),null==(r=a.get(t.target))||r.forEach(e=>{e(s,t)})})},e);n=s.thresholds||(Array.isArray(e.threshold)?e.threshold:[e.threshold||0]),r={id:t,observer:s,elements:a},l.set(t,r)}return r}(r),o=i.get(e)||[];return i.has(e)||i.set(e,o),o.push(t),s.observe(e),function(){o.splice(o.indexOf(t),1),0===o.length&&(i.delete(e),s.unobserve(e)),0===i.size&&(s.disconnect(),l.delete(a))}}var p=class extends a.Component{constructor(e){super(e),o(this,"node",null),o(this,"_unobserveCb",null),o(this,"handleNode",e=>{!this.node||(this.unobserve(),e||this.props.triggerOnce||this.props.skip||this.setState({inView:!!this.props.initialInView,entry:void 0})),this.node=e||null,this.observeNode()}),o(this,"handleChange",(e,t)=>{e&&this.props.triggerOnce&&this.unobserve(),"function"!=typeof this.props.children||this.setState({inView:e,entry:t}),this.props.onChange&&this.props.onChange(e,t)}),this.state={inView:!!e.initialInView,entry:void 0}}componentDidMount(){this.unobserve(),this.observeNode()}componentDidUpdate(e){(e.rootMargin!==this.props.rootMargin||e.root!==this.props.root||e.threshold!==this.props.threshold||e.skip!==this.props.skip||e.trackVisibility!==this.props.trackVisibility||e.delay!==this.props.delay)&&(this.unobserve(),this.observeNode())}componentWillUnmount(){this.unobserve()}observeNode(){if(!this.node||this.props.skip)return;let{threshold:e,root:t,rootMargin:r,trackVisibility:n,delay:a,fallbackInView:s}=this.props;this._unobserveCb=m(this.node,this.handleChange,{threshold:e,root:t,rootMargin:r,trackVisibility:n,delay:a},s)}unobserve(){this._unobserveCb&&(this._unobserveCb(),this._unobserveCb=null)}render(){let{children:e}=this.props;if("function"==typeof e){let{inView:t,entry:r}=this.state;return e({inView:t,entry:r,ref:this.handleNode})}let{as:t,triggerOnce:r,threshold:n,root:s,rootMargin:i,onChange:o,skip:l,trackVisibility:c,delay:u,initialInView:d,fallbackInView:f,...m}=this.props;return a.createElement(t||"div",{ref:this.handleNode,...m},e)}};function h({threshold:e,delay:t,trackVisibility:r,rootMargin:n,root:s,triggerOnce:i,skip:o,initialInView:l,fallbackInView:c,onChange:u}={}){var d;let[f,p]=a.useState(null),h=a.useRef(u),[x,g]=a.useState({inView:!!l,entry:void 0});h.current=u,a.useEffect(()=>{let a;if(!o&&f)return a=m(f,(e,t)=>{g({inView:e,entry:t}),h.current&&h.current(e,t),t.isIntersecting&&i&&a&&(a(),a=void 0)},{root:s,rootMargin:n,threshold:e,trackVisibility:r,delay:t},c),()=>{a&&a()}},[Array.isArray(e)?e.toString():e,f,s,n,i,o,r,c,t]);let y=null==(d=x.entry)?void 0:d.target,v=a.useRef(void 0);f||!y||i||o||v.current===y||(v.current=y,g({inView:!!l,entry:void 0}));let b=[p,x.inView,x.entry];return b.ref=b[0],b.inView=b[1],b.entry=b[2],b}},{react:"329PG","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],a48yr:[function(e,t,r){t.exports=e("17d97b099d36d9f6")},{"17d97b099d36d9f6":"cGAOp"}],cGAOp:[function(e,t,r){var n,a=Symbol.for("react.element"),s=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.server_context"),f=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.suspense_list"),h=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),g=Symbol.for("react.offscreen");function y(e){if("object"==typeof e&&null!==e){var t=e.$$typeof;switch(t){case a:switch(e=e.type){case i:case l:case o:case m:case p:return e;default:switch(e=e&&e.$$typeof){case d:case u:case f:case x:case h:case c:return e;default:return t}}case s:return t}}}n=Symbol.for("react.module.reference"),r.ContextConsumer=u,r.ContextProvider=c,r.Element=a,r.ForwardRef=f,r.Fragment=i,r.Lazy=x,r.Memo=h,r.Portal=s,r.Profiler=l,r.StrictMode=o,r.Suspense=m,r.SuspenseList=p,r.isAsyncMode=function(){return!1},r.isConcurrentMode=function(){return!1},r.isContextConsumer=function(e){return y(e)===u},r.isContextProvider=function(e){return y(e)===c},r.isElement=function(e){return"object"==typeof e&&null!==e&&e.$$typeof===a},r.isForwardRef=function(e){return y(e)===f},r.isFragment=function(e){return y(e)===i},r.isLazy=function(e){return y(e)===x},r.isMemo=function(e){return y(e)===h},r.isPortal=function(e){return y(e)===s},r.isProfiler=function(e){return y(e)===l},r.isStrictMode=function(e){return y(e)===o},r.isSuspense=function(e){return y(e)===m},r.isSuspenseList=function(e){return y(e)===p},r.isValidElementType=function(e){return"string"==typeof e||"function"==typeof e||e===i||e===l||e===o||e===m||e===p||e===g||"object"==typeof e&&null!==e&&(e.$$typeof===x||e.$$typeof===h||e.$$typeof===c||e.$$typeof===u||e.$$typeof===f||e.$$typeof===n||void 0!==e.getModuleId)},r.typeOf=y},{}],cfHRU:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r);var a=e("react/jsx-runtime"),s=e("react");n.interopDefault(s);var i=e("@tanstack/react-query"),o=e("@tanstack/react-virtual"),l=e("~hooks/useXueqiuQuery"),c=e("react-custom-scrollbars-2"),u=e("~/hooks/useColorTheme");r.default=({enabled:e,onCubeClick:t,isMiniMode:r=!1})=>{let{theme:n}=(0,u.useColorTheme)(),d=(0,s.useRef)(null),f=async({pageParam:e=1,queryKey:t})=>{let[r,{category:n,size:a}]=t,s=await (0,l.xueqiuQueryFn)(r,{category:n,page:e,size:a}),i=s?.data?.list||s.list||[];return{list:i}},{data:m,fetchNextPage:p,hasNextPage:h,isFetchingNextPage:x}=(0,i.useInfiniteQuery)({queryKey:["cube_rank_list",{category:"dayGain",size:20}],queryFn:f,getNextPageParam:(e,t)=>20===e.list.length?t.length+1:void 0,initialPageParam:1,enabled:e}),g=(0,s.useMemo)(()=>m?.pages.flatMap(e=>e.list)??[],[m]),y=h?g.length+1:g.length,v=r?44:56,b=(0,o.useVirtualizer)({count:y,getScrollElement:()=>d.current?.view||null,estimateSize:()=>v,overscan:1});return(0,a.jsxs)("div",{className:"h-full flex flex-col",children:[(0,a.jsx)("div",{className:`flex items-center border-b border-gray-200 bg-white sticky z-10 font-medium ${r?"py-2 px-2 text-xs":"py-2 px-4 text-sm"}`,children:(0,a.jsxs)("div",{className:"flex w-[96%]",children:[(0,a.jsx)("div",{className:"flex-1 text-left text-gray-700 whitespace-nowrap pr-2",children:"\u7ec4\u5408\u540d\u79f0"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u51c0\u503c"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u6708\u6536\u76ca"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u65e5\u6536\u76ca"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u8bc4\u5206"})]})}),(0,a.jsx)("div",{className:"flex-grow",style:{paddingBottom:"36px"},children:(0,a.jsx)(c.Scrollbars,{ref:d,autoHide:!0,children:(0,a.jsx)("div",{style:{height:`${b.getTotalSize()}px`,width:"96%",position:"relative"},children:b.getVirtualItems().map(e=>{let s=e.index>g.length-1;if(s)return(0,a.jsx)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center justify-center text-sm text-gray-500 ${h?"cursor-pointer hover:text-blue-500":""}`,onClick:()=>{h&&!x&&p()},children:x?"\u52a0\u8f7d\u4e2d...":h?"\u70b9\u51fb\u52a0\u8f7d\u66f4\u591a":"\u6ca1\u6709\u66f4\u591a\u4e86"},e.index);let i=g[e.index];return i?(0,a.jsxs)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center hover:bg-gray-50 border-b border-gray-100 cursor-pointer ${r?"px-2 py-1 text-xs":"px-4 py-2 text-sm"}`,onClick:()=>t?.(i.cube_symbol,i.cube_name),children:[(0,a.jsxs)("div",{className:"flex-1 min-w-0 pr-2",children:[(0,a.jsx)("div",{className:`truncate font-medium mb-0.5 tracking-wide ${r?"text-xs":"text-sm"}`,title:i.cube_name,children:i.cube_name}),(0,a.jsxs)("div",{className:`flex items-baseline tracking-wide ${r?"gap-1 text-[11px]":"gap-1.5 text-xs"}`,children:[(0,a.jsx)("span",{className:"inline-flex items-center text-slate-500 tabular-nums from-slate-50 to-slate-100 pr-1 py-0.5 rounded-sm whitespace-nowrap",title:i.owner_name,children:i.owner_name}),!r&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("span",{className:"text-slate-400 mx-0.5",children:"\xb7"}),(0,a.jsx)("span",{className:"text-slate-400 truncate",title:i.last_rb_symbol_name,children:i.last_rb_symbol_name})]})]})]}),(0,a.jsx)("div",{className:"w-16 text-right whitespace-nowrap",children:i.net_value.toFixed(4)}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${i.month_gain>=0?n.upColorTextTailwind:n.downColorTextTailwind}`,children:[i.month_gain>=0?"+":"",i.month_gain.toFixed(2),"%"]}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${i.daily_gain>=0?n.upColorTextTailwind:n.downColorTextTailwind}`,children:[i.daily_gain>=0?"+":"",i.daily_gain.toFixed(2),"%"]}),(0,a.jsx)("div",{className:"w-16 text-right whitespace-nowrap",children:i.score.toFixed(2)})]},e.index):null})})})})]})}},{"react/jsx-runtime":"8iOxN",react:"329PG","@tanstack/react-query":"7JJ8q","@tanstack/react-virtual":"1SXkB","~hooks/useXueqiuQuery":"d6ME5","react-custom-scrollbars-2":"fRm9B","~/hooks/useColorTheme":"cAvpQ","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"1SXkB":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"useVirtualizer",()=>c),n.export(r,"useWindowVirtualizer",()=>u);var a=e("react"),s=e("react-dom"),i=e("@tanstack/virtual-core");n.exportAll(i,r);let o="undefined"!=typeof document?a.useLayoutEffect:a.useEffect;function l(e){let t=a.useReducer(()=>({}),{})[1],r={...e,onChange:(r,n)=>{var a;n?(0,s.flushSync)(t):t(),null==(a=e.onChange)||a.call(e,r,n)}},[n]=a.useState(()=>new i.Virtualizer(r));return n.setOptions(r),o(()=>n._didMount(),[]),o(()=>n._willUpdate()),n}function c(e){return l({observeElementRect:i.observeElementRect,observeElementOffset:i.observeElementOffset,scrollToFn:i.elementScroll,...e})}function u(e){return l({getScrollElement:()=>"undefined"!=typeof document?window:null,observeElementRect:i.observeWindowRect,observeElementOffset:i.observeWindowOffset,scrollToFn:i.windowScroll,initialOffset:()=>"undefined"!=typeof document?window.scrollY:0,...e})}},{react:"329PG","react-dom":"f20Gy","@tanstack/virtual-core":"cIwlR","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],cIwlR:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r),n.export(r,"Virtualizer",()=>g),n.export(r,"approxEqual",()=>a.approxEqual),n.export(r,"debounce",()=>a.debounce),n.export(r,"defaultKeyExtractor",()=>i),n.export(r,"defaultRangeExtractor",()=>o),n.export(r,"elementScroll",()=>x),n.export(r,"measureElement",()=>p),n.export(r,"memo",()=>a.memo),n.export(r,"notUndefined",()=>a.notUndefined),n.export(r,"observeElementOffset",()=>f),n.export(r,"observeElementRect",()=>l),n.export(r,"observeWindowOffset",()=>m),n.export(r,"observeWindowRect",()=>u),n.export(r,"windowScroll",()=>h);var a=e("./utils.js");let s=e=>{let{offsetWidth:t,offsetHeight:r}=e;return{width:t,height:r}},i=e=>e,o=e=>{let t=Math.max(e.startIndex-e.overscan,0),r=Math.min(e.endIndex+e.overscan,e.count-1),n=[];for(let e=t;e<=r;e++)n.push(e);return n},l=(e,t)=>{let r=e.scrollElement;if(!r)return;let n=e.targetWindow;if(!n)return;let a=e=>{let{width:r,height:n}=e;t({width:Math.round(r),height:Math.round(n)})};if(a(s(r)),!n.ResizeObserver)return()=>{};let i=new n.ResizeObserver(t=>{let n=()=>{let e=t[0];if(null==e?void 0:e.borderBoxSize){let t=e.borderBoxSize[0];if(t){a({width:t.inlineSize,height:t.blockSize});return}}a(s(r))};e.options.useAnimationFrameWithResizeObserver?requestAnimationFrame(n):n()});return i.observe(r,{box:"border-box"}),()=>{i.unobserve(r)}},c={passive:!0},u=(e,t)=>{let r=e.scrollElement;if(!r)return;let n=()=>{t({width:r.innerWidth,height:r.innerHeight})};return n(),r.addEventListener("resize",n,c),()=>{r.removeEventListener("resize",n)}},d="undefined"==typeof window||"onscrollend"in window,f=(e,t)=>{let r=e.scrollElement;if(!r)return;let n=e.targetWindow;if(!n)return;let s=0,i=e.options.useScrollendEvent&&d?()=>void 0:(0,a.debounce)(n,()=>{t(s,!1)},e.options.isScrollingResetDelay),o=n=>()=>{let{horizontal:a,isRtl:o}=e.options;s=a?r.scrollLeft*(o&&-1||1):r.scrollTop,i(),t(s,n)},l=o(!0),u=o(!1);u(),r.addEventListener("scroll",l,c);let f=e.options.useScrollendEvent&&d;return f&&r.addEventListener("scrollend",u,c),()=>{r.removeEventListener("scroll",l),f&&r.removeEventListener("scrollend",u)}},m=(e,t)=>{let r=e.scrollElement;if(!r)return;let n=e.targetWindow;if(!n)return;let s=0,i=e.options.useScrollendEvent&&d?()=>void 0:(0,a.debounce)(n,()=>{t(s,!1)},e.options.isScrollingResetDelay),o=n=>()=>{s=r[e.options.horizontal?"scrollX":"scrollY"],i(),t(s,n)},l=o(!0),u=o(!1);u(),r.addEventListener("scroll",l,c);let f=e.options.useScrollendEvent&&d;return f&&r.addEventListener("scrollend",u,c),()=>{r.removeEventListener("scroll",l),f&&r.removeEventListener("scrollend",u)}},p=(e,t,r)=>{if(null==t?void 0:t.borderBoxSize){let e=t.borderBoxSize[0];if(e){let t=Math.round(e[r.options.horizontal?"inlineSize":"blockSize"]);return t}}return e[r.options.horizontal?"offsetWidth":"offsetHeight"]},h=(e,{adjustments:t=0,behavior:r},n)=>{var a,s;null==(s=null==(a=n.scrollElement)?void 0:a.scrollTo)||s.call(a,{[n.options.horizontal?"left":"top"]:e+t,behavior:r})},x=(e,{adjustments:t=0,behavior:r},n)=>{var a,s;null==(s=null==(a=n.scrollElement)?void 0:a.scrollTo)||s.call(a,{[n.options.horizontal?"left":"top"]:e+t,behavior:r})};class g{constructor(e){this.unsubs=[],this.scrollElement=null,this.targetWindow=null,this.isScrolling=!1,this.measurementsCache=[],this.itemSizeCache=new Map,this.pendingMeasuredCacheIndexes=[],this.scrollRect=null,this.scrollOffset=null,this.scrollDirection=null,this.scrollAdjustments=0,this.elementsCache=new Map,this.observer=(()=>{let e=null,t=()=>e||(this.targetWindow&&this.targetWindow.ResizeObserver?e=new this.targetWindow.ResizeObserver(e=>{e.forEach(e=>{let t=()=>{this._measureElement(e.target,e)};this.options.useAnimationFrameWithResizeObserver?requestAnimationFrame(t):t()})}):null);return{disconnect:()=>{var r;null==(r=t())||r.disconnect(),e=null},observe:e=>{var r;return null==(r=t())?void 0:r.observe(e,{box:"border-box"})},unobserve:e=>{var r;return null==(r=t())?void 0:r.unobserve(e)}}})(),this.range=null,this.setOptions=e=>{Object.entries(e).forEach(([t,r])=>{void 0===r&&delete e[t]}),this.options={debug:!1,initialOffset:0,overscan:1,paddingStart:0,paddingEnd:0,scrollPaddingStart:0,scrollPaddingEnd:0,horizontal:!1,getItemKey:i,rangeExtractor:o,onChange:()=>{},measureElement:p,initialRect:{width:0,height:0},scrollMargin:0,gap:0,indexAttribute:"data-index",initialMeasurementsCache:[],lanes:1,isScrollingResetDelay:150,enabled:!0,isRtl:!1,useScrollendEvent:!1,useAnimationFrameWithResizeObserver:!1,...e}},this.notify=e=>{var t,r;null==(r=(t=this.options).onChange)||r.call(t,this,e)},this.maybeNotify=(0,a.memo)(()=>(this.calculateRange(),[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]),e=>{this.notify(e)},{key:!1,debug:()=>this.options.debug,initialDeps:[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]}),this.cleanup=()=>{this.unsubs.filter(Boolean).forEach(e=>e()),this.unsubs=[],this.observer.disconnect(),this.scrollElement=null,this.targetWindow=null},this._didMount=()=>()=>{this.cleanup()},this._willUpdate=()=>{var e;let t=this.options.enabled?this.options.getScrollElement():null;if(this.scrollElement!==t){if(this.cleanup(),!t){this.maybeNotify();return}this.scrollElement=t,this.scrollElement&&"ownerDocument"in this.scrollElement?this.targetWindow=this.scrollElement.ownerDocument.defaultView:this.targetWindow=(null==(e=this.scrollElement)?void 0:e.window)??null,this.elementsCache.forEach(e=>{this.observer.observe(e)}),this._scrollToOffset(this.getScrollOffset(),{adjustments:void 0,behavior:void 0}),this.unsubs.push(this.options.observeElementRect(this,e=>{this.scrollRect=e,this.maybeNotify()})),this.unsubs.push(this.options.observeElementOffset(this,(e,t)=>{this.scrollAdjustments=0,this.scrollDirection=t?this.getScrollOffset()<e?"forward":"backward":null,this.scrollOffset=e,this.isScrolling=t,this.maybeNotify()}))}},this.getSize=()=>this.options.enabled?(this.scrollRect=this.scrollRect??this.options.initialRect,this.scrollRect[this.options.horizontal?"width":"height"]):(this.scrollRect=null,0),this.getScrollOffset=()=>this.options.enabled?(this.scrollOffset=this.scrollOffset??("function"==typeof this.options.initialOffset?this.options.initialOffset():this.options.initialOffset),this.scrollOffset):(this.scrollOffset=null,0),this.getFurthestMeasurement=(e,t)=>{let r=new Map,n=new Map;for(let a=t-1;a>=0;a--){let t=e[a];if(r.has(t.lane))continue;let s=n.get(t.lane);if(null==s||t.end>s.end?n.set(t.lane,t):t.end<s.end&&r.set(t.lane,!0),r.size===this.options.lanes)break}return n.size===this.options.lanes?Array.from(n.values()).sort((e,t)=>e.end===t.end?e.index-t.index:e.end-t.end)[0]:void 0},this.getMeasurementOptions=(0,a.memo)(()=>[this.options.count,this.options.paddingStart,this.options.scrollMargin,this.options.getItemKey,this.options.enabled],(e,t,r,n,a)=>(this.pendingMeasuredCacheIndexes=[],{count:e,paddingStart:t,scrollMargin:r,getItemKey:n,enabled:a}),{key:!1}),this.getMeasurements=(0,a.memo)(()=>[this.getMeasurementOptions(),this.itemSizeCache],({count:e,paddingStart:t,scrollMargin:r,getItemKey:n,enabled:a},s)=>{if(!a)return this.measurementsCache=[],this.itemSizeCache.clear(),[];0===this.measurementsCache.length&&(this.measurementsCache=this.options.initialMeasurementsCache,this.measurementsCache.forEach(e=>{this.itemSizeCache.set(e.key,e.size)}));let i=this.pendingMeasuredCacheIndexes.length>0?Math.min(...this.pendingMeasuredCacheIndexes):0;this.pendingMeasuredCacheIndexes=[];let o=this.measurementsCache.slice(0,i);for(let a=i;a<e;a++){let e=n(a),i=1===this.options.lanes?o[a-1]:this.getFurthestMeasurement(o,a),l=i?i.end+this.options.gap:t+r,c=s.get(e),u="number"==typeof c?c:this.options.estimateSize(a),d=l+u,f=i?i.lane:a%this.options.lanes;o[a]={index:a,start:l,size:u,end:d,key:e,lane:f}}return this.measurementsCache=o,o},{key:!1,debug:()=>this.options.debug}),this.calculateRange=(0,a.memo)(()=>[this.getMeasurements(),this.getSize(),this.getScrollOffset(),this.options.lanes],(e,t,r,n)=>this.range=e.length>0&&t>0?function({measurements:e,outerSize:t,scrollOffset:r,lanes:n}){let a=e.length-1,s=t=>e[t].start;if(e.length<=n)return{startIndex:0,endIndex:a};let i=y(0,a,s,r),o=i;if(1===n)for(;o<a&&e[o].end<r+t;)o++;else if(n>1){let s=Array(n).fill(0);for(;o<a&&s.some(e=>e<r+t);){let t=e[o];s[t.lane]=t.end,o++}let l=Array(n).fill(r+t);for(;i>=0&&l.some(e=>e>=r);){let t=e[i];l[t.lane]=t.start,i--}i=Math.max(0,i-i%n),o=Math.min(a,o+(n-1-o%n))}return{startIndex:i,endIndex:o}}({measurements:e,outerSize:t,scrollOffset:r,lanes:n}):null,{key:!1,debug:()=>this.options.debug}),this.getVirtualIndexes=(0,a.memo)(()=>{let e=null,t=null,r=this.calculateRange();return r&&(e=r.startIndex,t=r.endIndex),this.maybeNotify.updateDeps([this.isScrolling,e,t]),[this.options.rangeExtractor,this.options.overscan,this.options.count,e,t]},(e,t,r,n,a)=>null===n||null===a?[]:e({startIndex:n,endIndex:a,overscan:t,count:r}),{key:!1,debug:()=>this.options.debug}),this.indexFromElement=e=>{let t=this.options.indexAttribute,r=e.getAttribute(t);return r?parseInt(r,10):(console.warn(`Missing attribute name '${t}={index}' on measured element.`),-1)},this._measureElement=(e,t)=>{let r=this.indexFromElement(e),n=this.measurementsCache[r];if(!n)return;let a=n.key,s=this.elementsCache.get(a);s!==e&&(s&&this.observer.unobserve(s),this.observer.observe(e),this.elementsCache.set(a,e)),e.isConnected&&this.resizeItem(r,this.options.measureElement(e,t,this))},this.resizeItem=(e,t)=>{let r=this.measurementsCache[e];if(!r)return;let n=this.itemSizeCache.get(r.key)??r.size,a=t-n;0!==a&&((void 0!==this.shouldAdjustScrollPositionOnItemSizeChange?this.shouldAdjustScrollPositionOnItemSizeChange(r,a,this):r.start<this.getScrollOffset()+this.scrollAdjustments)&&this._scrollToOffset(this.getScrollOffset(),{adjustments:this.scrollAdjustments+=a,behavior:void 0}),this.pendingMeasuredCacheIndexes.push(r.index),this.itemSizeCache=new Map(this.itemSizeCache.set(r.key,t)),this.notify(!1))},this.measureElement=e=>{if(!e){this.elementsCache.forEach((e,t)=>{e.isConnected||(this.observer.unobserve(e),this.elementsCache.delete(t))});return}this._measureElement(e,void 0)},this.getVirtualItems=(0,a.memo)(()=>[this.getVirtualIndexes(),this.getMeasurements()],(e,t)=>{let r=[];for(let n=0,a=e.length;n<a;n++){let a=e[n],s=t[a];r.push(s)}return r},{key:!1,debug:()=>this.options.debug}),this.getVirtualItemForOffset=e=>{let t=this.getMeasurements();if(0!==t.length)return(0,a.notUndefined)(t[y(0,t.length-1,e=>(0,a.notUndefined)(t[e]).start,e)])},this.getOffsetForAlignment=(e,t,r=0)=>{let n=this.getSize(),a=this.getScrollOffset();"auto"===t&&(t=e>=a+n?"end":"start"),"center"===t?e+=(r-n)/2:"end"===t&&(e-=n);let s=this.getTotalSize()+this.options.scrollMargin-n;return Math.max(Math.min(s,e),0)},this.getOffsetForIndex=(e,t="auto")=>{e=Math.max(0,Math.min(e,this.options.count-1));let r=this.measurementsCache[e];if(!r)return;let n=this.getSize(),a=this.getScrollOffset();if("auto"===t){if(r.end>=a+n-this.options.scrollPaddingEnd)t="end";else{if(!(r.start<=a+this.options.scrollPaddingStart))return[a,t];t="start"}}let s="end"===t?r.end+this.options.scrollPaddingEnd:r.start-this.options.scrollPaddingStart;return[this.getOffsetForAlignment(s,t,r.size),t]},this.isDynamicMode=()=>this.elementsCache.size>0,this.scrollToOffset=(e,{align:t="start",behavior:r}={})=>{"smooth"===r&&this.isDynamicMode()&&console.warn("The `smooth` scroll behavior is not fully supported with dynamic size."),this._scrollToOffset(this.getOffsetForAlignment(e,t),{adjustments:void 0,behavior:r})},this.scrollToIndex=(e,{align:t="auto",behavior:r}={})=>{"smooth"===r&&this.isDynamicMode()&&console.warn("The `smooth` scroll behavior is not fully supported with dynamic size."),e=Math.max(0,Math.min(e,this.options.count-1));let n=0,s=t=>{if(!this.targetWindow)return;let n=this.getOffsetForIndex(e,t);if(!n){console.warn("Failed to get offset for index:",e);return}let[s,o]=n;this._scrollToOffset(s,{adjustments:void 0,behavior:r}),this.targetWindow.requestAnimationFrame(()=>{let t=this.getScrollOffset(),r=this.getOffsetForIndex(e,o);if(!r){console.warn("Failed to get offset for index:",e);return}(0,a.approxEqual)(r[0],t)||i(o)})},i=t=>{this.targetWindow&&(++n<10?this.targetWindow.requestAnimationFrame(()=>s(t)):console.warn(`Failed to scroll to index ${e} after 10 attempts.`))};s(t)},this.scrollBy=(e,{behavior:t}={})=>{"smooth"===t&&this.isDynamicMode()&&console.warn("The `smooth` scroll behavior is not fully supported with dynamic size."),this._scrollToOffset(this.getScrollOffset()+e,{adjustments:void 0,behavior:t})},this.getTotalSize=()=>{var e;let t;let r=this.getMeasurements();if(0===r.length)t=this.options.paddingStart;else if(1===this.options.lanes)t=(null==(e=r[r.length-1])?void 0:e.end)??0;else{let e=Array(this.options.lanes).fill(null),n=r.length-1;for(;n>=0&&e.some(e=>null===e);){let t=r[n];null===e[t.lane]&&(e[t.lane]=t.end),n--}t=Math.max(...e.filter(e=>null!==e))}return Math.max(t-this.options.scrollMargin+this.options.paddingEnd,0)},this._scrollToOffset=(e,{adjustments:t,behavior:r})=>{this.options.scrollToFn(e,{behavior:r,adjustments:t},this)},this.measure=()=>{this.itemSizeCache=new Map,this.notify(!1)},this.setOptions(e)}}let y=(e,t,r,n)=>{for(;e<=t;){let a=(e+t)/2|0,s=r(a);if(s<n)e=a+1;else{if(!(s>n))return a;t=a-1}}return e>0?e-1:0}},{"./utils.js":"69XXx","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"69XXx":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");function a(e,t,r){let n,a=r.initialDeps??[];function s(){var s,i,o,l;let c,u;r.key&&(null==(s=r.debug)?void 0:s.call(r))&&(c=Date.now());let d=e(),f=d.length!==a.length||d.some((e,t)=>a[t]!==e);if(!f)return n;if(a=d,r.key&&(null==(i=r.debug)?void 0:i.call(r))&&(u=Date.now()),n=t(...d),r.key&&(null==(o=r.debug)?void 0:o.call(r))){let e=Math.round((Date.now()-c)*100)/100,t=Math.round((Date.now()-u)*100)/100,n=t/16,a=(e,t)=>{for(e=String(e);e.length<t;)e=" "+e;return e};console.info(`%c\u23f1 ${a(t,5)} /${a(e,5)} ms`,`
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0,Math.min(120-120*n,120))}deg 100% 31%);`,null==r?void 0:r.key)}return null==(l=null==r?void 0:r.onChange)||l.call(r,n),n}return s.updateDeps=e=>{a=e},s}function s(e,t){if(void 0!==e)return e;throw Error(`Unexpected undefined${t?`: ${t}`:""}`)}n.defineInteropFlag(r),n.export(r,"approxEqual",()=>i),n.export(r,"debounce",()=>o),n.export(r,"memo",()=>a),n.export(r,"notUndefined",()=>s);let i=(e,t)=>1.01>Math.abs(e-t),o=(e,t,r)=>{let n;return function(...a){e.clearTimeout(n),n=e.setTimeout(()=>t.apply(this,a),r)}}},{"@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],fRm9B:[function(e,t,r){Object.defineProperty(r,"__esModule",{value:!0}),r.Scrollbars=void 0;var n,a=(n=e("49d9c44f62c02e14"))&&n.__esModule?n:{default:n};r.default=a.default,r.Scrollbars=a.default},{"49d9c44f62c02e14":"l6T4O"}],l6T4O:[function(e,t,r){Object.defineProperty(r,"__esModule",{value:!0});var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},a=function(){function e(e,t){for(var r=0;r<t.length;r++){var n=t[r];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,r,n){return r&&e(t.prototype,r),n&&e(t,n),t}}(),s=e("787cc552f9045b3"),i=g(s),o=g(e("f95d4f2008292164")),l=e("e1d4575eed7172d6"),c=g(e("94aaf0b199be1f81")),u=g(e("cb1d6cc789a3da10")),d=g(e("be5de87b01498055")),f=g(e("1aa2af136f867991")),m=g(e("e4585585ba8bcb80")),p=g(e("2fe10f97f4379fd4")),h=e("a18ac3fc13fb4ad0"),x=e("a963e72a51d9bd60");function g(e){return e&&e.__esModule?e:{default:e}}var y=function(e){function t(e){!function(e,t){if(!(e instanceof t))throw TypeError("Cannot call a class as a function")}(this,t);for(var r,n=arguments.length,a=Array(n>1?n-1:0),s=1;s<n;s++)a[s-1]=arguments[s];var i=function(e,t){if(!e)throw ReferenceError("this hasn't been initialised - super() hasn't been called");return t&&("object"==typeof t||"function"==typeof t)?t:e}(this,(r=t.__proto__||Object.getPrototypeOf(t)).call.apply(r,[this,e].concat(a)));return i.getScrollLeft=i.getScrollLeft.bind(i),i.getScrollTop=i.getScrollTop.bind(i),i.getScrollWidth=i.getScrollWidth.bind(i),i.getScrollHeight=i.getScrollHeight.bind(i),i.getClientWidth=i.getClientWidth.bind(i),i.getClientHeight=i.getClientHeight.bind(i),i.getValues=i.getValues.bind(i),i.getThumbHorizontalWidth=i.getThumbHorizontalWidth.bind(i),i.getThumbVerticalHeight=i.getThumbVerticalHeight.bind(i),i.getScrollLeftForOffset=i.getScrollLeftForOffset.bind(i),i.getScrollTopForOffset=i.getScrollTopForOffset.bind(i),i.scrollLeft=i.scrollLeft.bind(i),i.scrollTop=i.scrollTop.bind(i),i.scrollToLeft=i.scrollToLeft.bind(i),i.scrollToTop=i.scrollToTop.bind(i),i.scrollToRight=i.scrollToRight.bind(i),i.scrollToBottom=i.scrollToBottom.bind(i),i.handleTrackMouseEnter=i.handleTrackMouseEnter.bind(i),i.handleTrackMouseLeave=i.handleTrackMouseLeave.bind(i),i.handleHorizontalTrackMouseDown=i.handleHorizontalTrackMouseDown.bind(i),i.handleVerticalTrackMouseDown=i.handleVerticalTrackMouseDown.bind(i),i.handleHorizontalThumbMouseDown=i.handleHorizontalThumbMouseDown.bind(i),i.handleVerticalThumbMouseDown=i.handleVerticalThumbMouseDown.bind(i),i.handleWindowResize=i.handleWindowResize.bind(i),i.handleScroll=i.handleScroll.bind(i),i.handleDrag=i.handleDrag.bind(i),i.handleDragEnd=i.handleDragEnd.bind(i),i.state={didMountUniversal:!1},i}return function(e,t){if("function"!=typeof t&&null!==t)throw TypeError("Super expression must either be null or a function, not "+typeof t);e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}(t,e),a(t,[{key:"componentDidMount",value:function(){this.addListeners(),this.update(),this.componentDidMountUniversal()}},{key:"componentDidMountUniversal",value:function(){this.props.universal&&this.setState({didMountUniversal:!0})}},{key:"componentDidUpdate",value:function(){this.update()}},{key:"componentWillUnmount",value:function(){this.removeListeners(),(0,s.cancel)(this.requestFrame),clearTimeout(this.hideTracksTimeout),clearInterval(this.detectScrollingInterval)}},{key:"getScrollLeft",value:function(){return this.view?this.view.scrollLeft:0}},{key:"getScrollTop",value:function(){return this.view?this.view.scrollTop:0}},{key:"getScrollWidth",value:function(){return this.view?this.view.scrollWidth:0}},{key:"getScrollHeight",value:function(){return this.view?this.view.scrollHeight:0}},{key:"getClientWidth",value:function(){return this.view?this.view.clientWidth:0}},{key:"getClientHeight",value:function(){return this.view?this.view.clientHeight:0}},{key:"getValues",value:function(){var e=this.view||{},t=e.scrollLeft,r=void 0===t?0:t,n=e.scrollTop,a=void 0===n?0:n,s=e.scrollWidth,i=void 0===s?0:s,o=e.scrollHeight,l=void 0===o?0:o,c=e.clientWidth,u=void 0===c?0:c,d=e.clientHeight,f=void 0===d?0:d;return{left:r/(i-u)||0,top:a/(l-f)||0,scrollLeft:r,scrollTop:a,scrollWidth:i,scrollHeight:l,clientWidth:u,clientHeight:f}}},{key:"getThumbHorizontalWidth",value:function(){var e=this.props,t=e.thumbSize,r=e.thumbMinSize,n=this.view,a=n.scrollWidth,s=n.clientWidth,i=(0,m.default)(this.trackHorizontal),o=Math.ceil(s/a*i);return i<=o?0:t||Math.max(o,r)}},{key:"getThumbVerticalHeight",value:function(){var e=this.props,t=e.thumbSize,r=e.thumbMinSize,n=this.view,a=n.scrollHeight,s=n.clientHeight,i=(0,p.default)(this.trackVertical),o=Math.ceil(s/a*i);return i<=o?0:t||Math.max(o,r)}},{key:"getScrollLeftForOffset",value:function(e){var t=this.view,r=t.scrollWidth,n=t.clientWidth;return e/((0,m.default)(this.trackHorizontal)-this.getThumbHorizontalWidth())*(r-n)}},{key:"getScrollTopForOffset",value:function(e){var t=this.view,r=t.scrollHeight,n=t.clientHeight;return e/((0,p.default)(this.trackVertical)-this.getThumbVerticalHeight())*(r-n)}},{key:"scrollLeft",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;this.view&&(this.view.scrollLeft=e)}},{key:"scrollTop",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;this.view&&(this.view.scrollTop=e)}},{key:"scrollToLeft",value:function(){this.view&&(this.view.scrollLeft=0)}},{key:"scrollToTop",value:function(){this.view&&(this.view.scrollTop=0)}},{key:"scrollToRight",value:function(){this.view&&(this.view.scrollLeft=this.view.scrollWidth)}},{key:"scrollToBottom",value:function(){this.view&&(this.view.scrollTop=this.view.scrollHeight)}},{key:"addListeners",value:function(){if("undefined"!=typeof document&&this.view){var e=this.view,t=this.trackHorizontal,r=this.trackVertical,n=this.thumbHorizontal,a=this.thumbVertical;e.addEventListener("scroll",this.handleScroll),(0,d.default)()&&(t.addEventListener("mouseenter",this.handleTrackMouseEnter),t.addEventListener("mouseleave",this.handleTrackMouseLeave),t.addEventListener("mousedown",this.handleHorizontalTrackMouseDown),r.addEventListener("mouseenter",this.handleTrackMouseEnter),r.addEventListener("mouseleave",this.handleTrackMouseLeave),r.addEventListener("mousedown",this.handleVerticalTrackMouseDown),n.addEventListener("mousedown",this.handleHorizontalThumbMouseDown),a.addEventListener("mousedown",this.handleVerticalThumbMouseDown),window.addEventListener("resize",this.handleWindowResize))}}},{key:"removeListeners",value:function(){if("undefined"!=typeof document&&this.view){var e=this.view,t=this.trackHorizontal,r=this.trackVertical,n=this.thumbHorizontal,a=this.thumbVertical;e.removeEventListener("scroll",this.handleScroll),(0,d.default)()&&(t.removeEventListener("mouseenter",this.handleTrackMouseEnter),t.removeEventListener("mouseleave",this.handleTrackMouseLeave),t.removeEventListener("mousedown",this.handleHorizontalTrackMouseDown),r.removeEventListener("mouseenter",this.handleTrackMouseEnter),r.removeEventListener("mouseleave",this.handleTrackMouseLeave),r.removeEventListener("mousedown",this.handleVerticalTrackMouseDown),n.removeEventListener("mousedown",this.handleHorizontalThumbMouseDown),a.removeEventListener("mousedown",this.handleVerticalThumbMouseDown),window.removeEventListener("resize",this.handleWindowResize),this.teardownDragging())}}},{key:"handleScroll",value:function(e){var t=this,r=this.props,n=r.onScroll,a=r.onScrollFrame;n&&n(e),this.update(function(e){var r=e.scrollLeft,n=e.scrollTop;t.viewScrollLeft=r,t.viewScrollTop=n,a&&a(e)}),this.detectScrolling()}},{key:"handleScrollStart",value:function(){var e=this.props.onScrollStart;e&&e(),this.handleScrollStartAutoHide()}},{key:"handleScrollStartAutoHide",value:function(){this.props.autoHide&&this.showTracks()}},{key:"handleScrollStop",value:function(){var e=this.props.onScrollStop;e&&e(),this.handleScrollStopAutoHide()}},{key:"handleScrollStopAutoHide",value:function(){this.props.autoHide&&this.hideTracks()}},{key:"handleWindowResize",value:function(){(0,d.default)(!1),this.forceUpdate()}},{key:"handleHorizontalTrackMouseDown",value:function(e){e.preventDefault();var t=e.target,r=e.clientX,n=t.getBoundingClientRect().left,a=this.getThumbHorizontalWidth();this.view.scrollLeft=this.getScrollLeftForOffset(Math.abs(n-r)-a/2)}},{key:"handleVerticalTrackMouseDown",value:function(e){e.preventDefault();var t=e.target,r=e.clientY,n=t.getBoundingClientRect().top,a=this.getThumbVerticalHeight();this.view.scrollTop=this.getScrollTopForOffset(Math.abs(n-r)-a/2)}},{key:"handleHorizontalThumbMouseDown",value:function(e){e.preventDefault(),this.handleDragStart(e);var t=e.target,r=e.clientX,n=t.offsetWidth,a=t.getBoundingClientRect().left;this.prevPageX=n-(r-a)}},{key:"handleVerticalThumbMouseDown",value:function(e){e.preventDefault(),this.handleDragStart(e);var t=e.target,r=e.clientY,n=t.offsetHeight,a=t.getBoundingClientRect().top;this.prevPageY=n-(r-a)}},{key:"setupDragging",value:function(){(0,o.default)(document.body,h.disableSelectStyle),document.addEventListener("mousemove",this.handleDrag),document.addEventListener("mouseup",this.handleDragEnd),document.onselectstart=f.default}},{key:"teardownDragging",value:function(){(0,o.default)(document.body,h.disableSelectStyleReset),document.removeEventListener("mousemove",this.handleDrag),document.removeEventListener("mouseup",this.handleDragEnd),document.onselectstart=void 0}},{key:"handleDragStart",value:function(e){this.dragging=!0,e.stopImmediatePropagation(),this.setupDragging()}},{key:"handleDrag",value:function(e){if(this.prevPageX){var t=e.clientX,r=this.trackHorizontal.getBoundingClientRect().left,n=this.getThumbHorizontalWidth()-this.prevPageX;this.view.scrollLeft=this.getScrollLeftForOffset(-r+t-n)}if(this.prevPageY){var a=e.clientY,s=this.trackVertical.getBoundingClientRect().top,i=this.getThumbVerticalHeight()-this.prevPageY;this.view.scrollTop=this.getScrollTopForOffset(-s+a-i)}return!1}},{key:"handleDragEnd",value:function(){this.dragging=!1,this.prevPageX=this.prevPageY=0,this.teardownDragging(),this.handleDragEndAutoHide()}},{key:"handleDragEndAutoHide",value:function(){this.props.autoHide&&this.hideTracks()}},{key:"handleTrackMouseEnter",value:function(){this.trackMouseOver=!0,this.handleTrackMouseEnterAutoHide()}},{key:"handleTrackMouseEnterAutoHide",value:function(){this.props.autoHide&&this.showTracks()}},{key:"handleTrackMouseLeave",value:function(){this.trackMouseOver=!1,this.handleTrackMouseLeaveAutoHide()}},{key:"handleTrackMouseLeaveAutoHide",value:function(){this.props.autoHide&&this.hideTracks()}},{key:"showTracks",value:function(){clearTimeout(this.hideTracksTimeout),(0,o.default)(this.trackHorizontal,{opacity:1}),(0,o.default)(this.trackVertical,{opacity:1})}},{key:"hideTracks",value:function(){var e=this;if(!this.dragging&&!this.scrolling&&!this.trackMouseOver){var t=this.props.autoHideTimeout;clearTimeout(this.hideTracksTimeout),this.hideTracksTimeout=setTimeout(function(){(0,o.default)(e.trackHorizontal,{opacity:0}),(0,o.default)(e.trackVertical,{opacity:0})},t)}}},{key:"detectScrolling",value:function(){var e=this;this.scrolling||(this.scrolling=!0,this.handleScrollStart(),this.detectScrollingInterval=setInterval(function(){e.lastViewScrollLeft===e.viewScrollLeft&&e.lastViewScrollTop===e.viewScrollTop&&(clearInterval(e.detectScrollingInterval),e.scrolling=!1,e.handleScrollStop()),e.lastViewScrollLeft=e.viewScrollLeft,e.lastViewScrollTop=e.viewScrollTop},100))}},{key:"raf",value:function(e){var t=this;this.requestFrame&&i.default.cancel(this.requestFrame),this.requestFrame=(0,i.default)(function(){t.requestFrame=void 0,e()})}},{key:"update",value:function(e){var t=this;this.raf(function(){return t._update(e)})}},{key:"_update",value:function(e){var t=this.props,r=t.onUpdate,n=t.hideTracksWhenNotNeeded,a=this.getValues();if((0,d.default)()){var s=a.scrollLeft,i=a.clientWidth,l=a.scrollWidth,c=(0,m.default)(this.trackHorizontal),u=this.getThumbHorizontalWidth(),f=s/(l-i)*(c-u),h=a.scrollTop,x=a.clientHeight,g=a.scrollHeight,y=(0,p.default)(this.trackVertical),v=this.getThumbVerticalHeight(),b=h/(g-x)*(y-v);n&&((0,o.default)(this.trackHorizontal,{visibility:l>i?"visible":"hidden"}),(0,o.default)(this.trackVertical,{visibility:g>x?"visible":"hidden"})),(0,o.default)(this.thumbHorizontal,{width:u,transform:"translateX("+f+"px)"}),(0,o.default)(this.thumbVertical,{height:v,transform:"translateY("+b+"px)"})}r&&r(a),"function"==typeof e&&e(a)}},{key:"render",value:function(){var e=this,t=(0,d.default)(),r=this.props,a=(r.onScroll,r.onScrollFrame,r.onScrollStart,r.onScrollStop,r.onUpdate,r.renderView),s=r.renderTrackHorizontal,i=r.renderTrackVertical,o=r.renderThumbHorizontal,c=r.renderThumbVertical,f=r.tagName,m=(r.hideTracksWhenNotNeeded,r.autoHide),p=(r.autoHideTimeout,r.autoHideDuration),x=(r.thumbSize,r.thumbMinSize,r.universal),g=r.autoHeight,y=r.autoHeightMin,v=r.autoHeightMax,b=r.style,w=r.children,k=function(e,t){var r={};for(var n in e)!(t.indexOf(n)>=0)&&Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n]);return r}(r,["onScroll","onScrollFrame","onScrollStart","onScrollStop","onUpdate","renderView","renderTrackHorizontal","renderTrackVertical","renderThumbHorizontal","renderThumbVertical","tagName","hideTracksWhenNotNeeded","autoHide","autoHideTimeout","autoHideDuration","thumbSize","thumbMinSize","universal","autoHeight","autoHeightMin","autoHeightMax","style","children"]),j=this.state.didMountUniversal,T=n({},h.containerStyleDefault,g&&n({},h.containerStyleAutoHeight,{minHeight:y,maxHeight:v}),b),S=n({},h.viewStyleDefault,{marginRight:t?-t:0,marginBottom:t?-t:0},g&&n({},h.viewStyleAutoHeight,{minHeight:(0,u.default)(y)?"calc("+y+" + "+t+"px)":y+t,maxHeight:(0,u.default)(v)?"calc("+v+" + "+t+"px)":v+t}),g&&x&&!j&&{minHeight:y,maxHeight:v},x&&!j&&h.viewStyleUniversalInitial),N={transition:"opacity "+p+"ms",opacity:0},_=n({},h.trackHorizontalStyleDefault,m&&N,(!t||x&&!j)&&{display:"none"}),C=n({},h.trackVerticalStyleDefault,m&&N,(!t||x&&!j)&&{display:"none"});return(0,l.createElement)(f,n({},k,{style:T,ref:function(t){e.container=t}}),[(0,l.cloneElement)(a({style:S}),{key:"view",ref:function(t){e.view=t}},w),(0,l.cloneElement)(s({style:_}),{key:"trackHorizontal",ref:function(t){e.trackHorizontal=t}},(0,l.cloneElement)(o({style:h.thumbHorizontalStyleDefault}),{ref:function(t){e.thumbHorizontal=t}})),(0,l.cloneElement)(i({style:C}),{key:"trackVertical",ref:function(t){e.trackVertical=t}},(0,l.cloneElement)(c({style:h.thumbVerticalStyleDefault}),{ref:function(t){e.thumbVertical=t}}))])}}]),t}(l.Component);r.default=y,y.propTypes={onScroll:c.default.func,onScrollFrame:c.default.func,onScrollStart:c.default.func,onScrollStop:c.default.func,onUpdate:c.default.func,renderView:c.default.func,renderTrackHorizontal:c.default.func,renderTrackVertical:c.default.func,renderThumbHorizontal:c.default.func,renderThumbVertical:c.default.func,tagName:c.default.string,thumbSize:c.default.number,thumbMinSize:c.default.number,hideTracksWhenNotNeeded:c.default.bool,autoHide:c.default.bool,autoHideTimeout:c.default.number,autoHideDuration:c.default.number,autoHeight:c.default.bool,autoHeightMin:c.default.oneOfType([c.default.number,c.default.string]),autoHeightMax:c.default.oneOfType([c.default.number,c.default.string]),universal:c.default.bool,style:c.default.object,children:c.default.node},y.defaultProps={renderView:x.renderViewDefault,renderTrackHorizontal:x.renderTrackHorizontalDefault,renderTrackVertical:x.renderTrackVerticalDefault,renderThumbHorizontal:x.renderThumbHorizontalDefault,renderThumbVertical:x.renderThumbVerticalDefault,tagName:"div",thumbMinSize:30,hideTracksWhenNotNeeded:!1,autoHide:!1,autoHideTimeout:1e3,autoHideDuration:200,autoHeight:!1,autoHeightMin:0,autoHeightMax:200,universal:!1}},{"787cc552f9045b3":"f6AbK",f95d4f2008292164:"6o7wW",e1d4575eed7172d6:"329PG","94aaf0b199be1f81":"9DVzE",cb1d6cc789a3da10:"465pn",be5de87b01498055:"gXSH6","1aa2af136f867991":"fHRrD",e4585585ba8bcb80:"jzDBv","2fe10f97f4379fd4":"gQXhA",a18ac3fc13fb4ad0:"8HVo2",a963e72a51d9bd60:"cr8Kh"}],f6AbK:[function(e,t,r){for(var n=arguments[3],a=e("8ac08eb46c52bf57"),s="undefined"==typeof window?n:window,i=["moz","webkit"],o="AnimationFrame",l=s["request"+o],c=s["cancel"+o]||s["cancelRequest"+o],u=0;!l&&u<i.length;u++)l=s[i[u]+"Request"+o],c=s[i[u]+"Cancel"+o]||s[i[u]+"CancelRequest"+o];if(!l||!c){var d=0,f=0,m=[],p=1e3/60;l=function(e){if(0===m.length){var t=a(),r=Math.max(0,p-(t-d));d=r+t,setTimeout(function(){var e=m.slice(0);m.length=0;for(var t=0;t<e.length;t++)if(!e[t].cancelled)try{e[t].callback(d)}catch(e){setTimeout(function(){throw e},0)}},Math.round(r))}return m.push({handle:++f,callback:e,cancelled:!1}),f},c=function(e){for(var t=0;t<m.length;t++)m[t].handle===e&&(m[t].cancelled=!0)}}t.exports=function(e){return l.call(s,e)},t.exports.cancel=function(){c.apply(s,arguments)},t.exports.polyfill=function(e){e||(e=s),e.requestAnimationFrame=l,e.cancelAnimationFrame=c}},{"8ac08eb46c52bf57":"1K0WP"}],"1K0WP":[function(e,t,r){var n=e("8e102ffac3078272");(function(){var e,r,a,s;"undefined"!=typeof performance&&null!==performance&&performance.now?t.exports=function(){return performance.now()}:null!=n&&n.hrtime?(t.exports=function(){return(e()-s)/1e6},r=n.hrtime,s=(e=function(){var e;return 1e9*(e=r())[0]+e[1]})()-1e9*n.uptime()):Date.now?(t.exports=function(){return Date.now()-a},a=Date.now()):(t.exports=function(){return new Date().getTime()-a},a=new Date().getTime())}).call(this)},{"8e102ffac3078272":"7bs1J"}],"7bs1J":[function(e,t,r){var n,a,s,i,o=Object.create,l=Object.defineProperty,c=Object.getOwnPropertyDescriptor,u=Object.getOwnPropertyNames,d=Object.getPrototypeOf,f=Object.prototype.hasOwnProperty,m=(e,t,r,n)=>{if(t&&"object"==typeof t||"function"==typeof t)for(let a of u(t))f.call(e,a)||a===r||l(e,a,{get:()=>t[a],enumerable:!(n=c(t,a))||n.enumerable});return e},p=(e,t,r)=>(r=null!=e?o(d(e)):{},m(!t&&e&&e.__esModule?r:l(r,"default",{value:e,enumerable:!0}),e)),h=(n=(e,t)=>{var r,n,a=t.exports={};function s(){throw Error("setTimeout has not been defined")}function i(){throw Error("clearTimeout has not been defined")}function o(e){if(r===setTimeout)return setTimeout(e,0);if((r===s||!r)&&setTimeout)return r=setTimeout,setTimeout(e,0);try{return r(e,0)}catch(t){try{return r.call(null,e,0)}catch(t){return r.call(this,e,0)}}}!function(){try{r="function"==typeof setTimeout?setTimeout:s}catch(e){r=s}try{n="function"==typeof clearTimeout?clearTimeout:i}catch(e){n=i}}();var l,c=[],u=!1,d=-1;function f(){u&&l&&(u=!1,l.length?c=l.concat(c):d=-1,c.length&&m())}function m(){if(!u){var e=o(f);u=!0;for(var t=c.length;t;){for(l=c,c=[];++d<t;)l&&l[d].run();d=-1,t=c.length}l=null,u=!1,function(e){if(n===clearTimeout)return clearTimeout(e);if((n===i||!n)&&clearTimeout)return n=clearTimeout,clearTimeout(e);try{n(e)}catch(t){try{return n.call(null,e)}catch(t){return n.call(this,e)}}}(e)}}function p(e,t){this.fun=e,this.array=t}function h(){}a.nextTick=function(e){var t=Array(arguments.length-1);if(arguments.length>1)for(var r=1;r<arguments.length;r++)t[r-1]=arguments[r];c.push(new p(e,t)),1!==c.length||u||o(m)},p.prototype.run=function(){this.fun.apply(null,this.array)},a.title="browser",a.browser=!0,a.env={},a.argv=[],a.version="",a.versions={},a.on=h,a.addListener=h,a.once=h,a.off=h,a.removeListener=h,a.removeAllListeners=h,a.emit=h,a.prependListener=h,a.prependOnceListener=h,a.listeners=function(e){return[]},a.binding=function(e){throw Error("process.binding is not supported")},a.cwd=function(){return"/"},a.chdir=function(e){throw Error("process.chdir is not supported")},a.umask=function(){return 0}},()=>(a||n((a={exports:{}}).exports,a),a.exports)),x={};((e,t)=>{for(var r in t)l(e,r,{get:t[r],enumerable:!0})})(x,{default:()=>y}),t.exports=m(l({},"__esModule",{value:!0}),x);var g=p(h());s=p(h()),i=t.exports,m(x,s,"default"),i&&m(i,s,"default");var y=g.default},{}],"6o7wW":[function(e,t,r){var n=e("19387f095d74026b"),a=e("c8f92c41c20eb95c"),s={float:"cssFloat"},i=e("30210154c07953bd");function o(e,t,r){var o,l,c=s[t];if(void 0===c&&(l=n(o=a(t)),s[o]=s[t]=s[l]=l,c=l),c){if(void 0===r)return e.style[c];e.style[c]=i(c,r)}}function l(){2==arguments.length?"string"==typeof arguments[1]?arguments[0].style.cssText=arguments[1]:function(e,t){for(var r in t)t.hasOwnProperty(r)&&o(e,r,t[r])}(arguments[0],arguments[1]):o(arguments[0],arguments[1],arguments[2])}t.exports=l,t.exports.set=l,t.exports.get=function(e,t){return Array.isArray(t)?t.reduce(function(t,r){return t[r]=o(e,r||""),t},{}):o(e,t||"")}},{"19387f095d74026b":"gyKtv",c8f92c41c20eb95c:"fB2F2","30210154c07953bd":"2795O"}],gyKtv:[function(e,t,r){var n=null,a=["Webkit","Moz","O","ms"];t.exports=function(e){n||(n=document.createElement("div"));var t=n.style;if(e in t)return e;for(var r=e.charAt(0).toUpperCase()+e.slice(1),s=a.length;s>=0;s--){var i=a[s]+r;if(i in t)return i}return!1}},{}],fB2F2:[function(e,t,r){var n=e("ad7988034149390f");t.exports=function(e){return n(e).replace(/\s(\w)/g,function(e,t){return t.toUpperCase()})}},{ad7988034149390f:"lbGXb"}],lbGXb:[function(e,t,r){var n=e("eb78537b5f4bd14b");t.exports=function(e){return n(e).replace(/[\W_]+(.|$)/g,function(e,t){return t?" "+t:""}).trim()}},{eb78537b5f4bd14b:"gJqGx"}],gJqGx:[function(e,t,r){t.exports=function(e){return n.test(e)?e.toLowerCase():a.test(e)?(e.replace(i,function(e,t){return t?" "+t:""})||e).toLowerCase():s.test(e)?e.replace(o,function(e,t,r){return t+" "+r.toLowerCase().split("").join(" ")}).toLowerCase():e.toLowerCase()};var n=/\s/,a=/(_|-|\.|:)/,s=/([a-z][A-Z]|[A-Z][a-z])/,i=/[\W_]+(.|$)/g,o=/(.)([A-Z]+)/g},{}],"2795O":[function(e,t,r){var n={animationIterationCount:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridRow:!0,gridColumn:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,stopOpacity:!0,strokeDashoffset:!0,strokeOpacity:!0,strokeWidth:!0};t.exports=function(e,t){return"number"!=typeof t||n[e]?t:t+"px"}},{}],"9DVzE":[function(e,t,r){t.exports=e("ec56c2c14d36aeb0")()},{ec56c2c14d36aeb0:"5iB3Z"}],"5iB3Z":[function(e,t,r){var n=e("5378f1047c18e058");function a(){}function s(){}s.resetWarningCache=a,t.exports=function(){function e(e,t,r,a,s,i){if(i!==n){var o=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw o.name="Invariant Violation",o}}function t(){return e}e.isRequired=e;var r={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:s,resetWarningCache:a};return r.PropTypes=r,r}},{"5378f1047c18e058":"eL5Jx"}],eL5Jx:[function(e,t,r){t.exports="SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"},{}],"465pn":[function(e,t,r){Object.defineProperty(r,"__esModule",{value:!0}),r.default=function(e){return"string"==typeof e}},{}],gXSH6:[function(e,t,r){Object.defineProperty(r,"__esModule",{value:!0}),r.default=function(){var e=!(arguments.length>0)||void 0===arguments[0]||arguments[0];if(e&&!1!==s)return s;if("undefined"!=typeof document){var t=document.createElement("div");(0,a.default)(t,{width:100,height:100,position:"absolute",top:-9999,overflow:"scroll",MsOverflowStyle:"scrollbar"}),document.body.appendChild(t),s=t.offsetWidth-t.clientWidth,document.body.removeChild(t)}else s=0;return s||0};var n,a=(n=e("eb2cd5467d2b8984"))&&n.__esModule?n:{default:n},s=!1},{eb2cd5467d2b8984:"6o7wW"}],fHRrD:[function(e,t,r){Object.defineProperty(r,"__esModule",{value:!0}),r.default=function(){return!1}},{}],jzDBv:[function(e,t,r){Object.defineProperty(r,"__esModule",{value:!0}),r.default=function(e){var t=e.clientWidth,r=getComputedStyle(e),n=r.paddingLeft,a=r.paddingRight;return t-parseFloat(n)-parseFloat(a)}},{}],gQXhA:[function(e,t,r){Object.defineProperty(r,"__esModule",{value:!0}),r.default=function(e){var t=e.clientHeight,r=getComputedStyle(e),n=r.paddingTop,a=r.paddingBottom;return t-parseFloat(n)-parseFloat(a)}},{}],"8HVo2":[function(e,t,r){Object.defineProperty(r,"__esModule",{value:!0}),r.containerStyleDefault={position:"relative",overflow:"hidden",width:"100%",height:"100%"},r.containerStyleAutoHeight={height:"auto"},r.viewStyleDefault={position:"absolute",top:0,left:0,right:0,bottom:0,overflow:"scroll",WebkitOverflowScrolling:"touch"},r.viewStyleAutoHeight={position:"relative",top:void 0,left:void 0,right:void 0,bottom:void 0},r.viewStyleUniversalInitial={overflow:"hidden",marginRight:0,marginBottom:0},r.trackHorizontalStyleDefault={position:"absolute",height:6},r.trackVerticalStyleDefault={position:"absolute",width:6},r.thumbHorizontalStyleDefault={position:"relative",display:"block",height:"100%"},r.thumbVerticalStyleDefault={position:"relative",display:"block",width:"100%"},r.disableSelectStyle={userSelect:"none"},r.disableSelectStyleReset={userSelect:""}},{}],cr8Kh:[function(e,t,r){Object.defineProperty(r,"__esModule",{value:!0});var n,a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e};r.renderViewDefault=function(e){return s.default.createElement("div",e)},r.renderTrackHorizontalDefault=function(e){var t=e.style,r=i(e,["style"]),n=a({},t,{right:2,bottom:2,left:2,borderRadius:3});return s.default.createElement("div",a({style:n},r))},r.renderTrackVerticalDefault=function(e){var t=e.style,r=i(e,["style"]),n=a({},t,{right:2,bottom:2,top:2,borderRadius:3});return s.default.createElement("div",a({style:n},r))},r.renderThumbHorizontalDefault=function(e){var t=e.style,r=i(e,["style"]),n=a({},t,{cursor:"pointer",borderRadius:"inherit",backgroundColor:"rgba(0,0,0,.2)"});return s.default.createElement("div",a({style:n},r))},r.renderThumbVerticalDefault=function(e){var t=e.style,r=i(e,["style"]),n=a({},t,{cursor:"pointer",borderRadius:"inherit",backgroundColor:"rgba(0,0,0,.2)"});return s.default.createElement("div",a({style:n},r))};var s=(n=e("d2aa0a77702f2545"))&&n.__esModule?n:{default:n};function i(e,t){var r={};for(var n in e)!(t.indexOf(n)>=0)&&Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n]);return r}},{d2aa0a77702f2545:"329PG"}],"9N7a3":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r);var a=e("react/jsx-runtime"),s=e("react");n.interopDefault(s);var i=e("@tanstack/react-query"),o=e("@tanstack/react-virtual"),l=e("~hooks/useXueqiuQuery"),c=e("react-custom-scrollbars-2"),u=e("~/hooks/useColorTheme");r.default=({enabled:e,onCubeClick:t,isMiniMode:r=!1})=>{let{theme:n}=(0,u.useColorTheme)(),d=(0,s.useRef)(null),f=async({pageParam:e=1,queryKey:t})=>{let[r,{category:n,size:a}]=t,s=await (0,l.xueqiuQueryFn)(r,{category:n,page:e,size:a}),i=s?.data?.list||s.list||[];return{list:i}},{data:m,fetchNextPage:p,hasNextPage:h,isFetchingNextPage:x}=(0,i.useInfiniteQuery)({queryKey:["cube_rank_list",{category:"drawdown",size:20}],queryFn:f,getNextPageParam:(e,t)=>20===e.list.length?t.length+1:void 0,initialPageParam:1,enabled:e}),g=(0,s.useMemo)(()=>m?.pages.flatMap(e=>e.list)??[],[m]),y=h?g.length+1:g.length,v=r?44:56,b=(0,o.useVirtualizer)({count:y,getScrollElement:()=>d.current?.view||null,estimateSize:()=>v,overscan:1});return(0,a.jsxs)("div",{className:"h-full flex flex-col",children:[(0,a.jsx)("div",{className:`flex items-center border-b border-gray-200 bg-white sticky z-10 font-medium ${r?"py-2 px-2 text-xs":"py-2 px-4 text-sm"}`,children:(0,a.jsxs)("div",{className:"flex w-[96%]",children:[(0,a.jsx)("div",{className:"flex-1 text-left text-gray-700 whitespace-nowrap pr-2",children:"\u7ec4\u5408\u540d\u79f0"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u51c0\u503c"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u6708\u6536\u76ca"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u65e5\u6536\u76ca"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u6700\u5927\u56de\u64a4"})]})}),(0,a.jsx)("div",{className:"flex-grow",style:{paddingBottom:"36px"},children:(0,a.jsx)(c.Scrollbars,{ref:d,autoHide:!0,children:(0,a.jsx)("div",{style:{height:`${b.getTotalSize()}px`,width:"96%",position:"relative"},children:b.getVirtualItems().map(e=>{let s=e.index>g.length-1;if(s)return(0,a.jsx)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center justify-center text-sm text-gray-500 ${h?"cursor-pointer hover:text-blue-500":""}`,onClick:()=>{h&&!x&&p()},children:x?"\u52a0\u8f7d\u4e2d...":h?"\u70b9\u51fb\u52a0\u8f7d\u66f4\u591a":"\u6ca1\u6709\u66f4\u591a\u4e86"},e.index);let i=g[e.index];return i?(0,a.jsxs)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center hover:bg-gray-50 border-b border-gray-100 cursor-pointer ${r?"px-2 py-1 text-xs":"px-4 py-2 text-sm"}`,onClick:()=>t?.(i.cube_symbol,i.cube_name),children:[(0,a.jsxs)("div",{className:"flex-1 min-w-0 pr-2",children:[(0,a.jsx)("div",{className:`truncate font-medium mb-0.5 tracking-wide ${r?"text-xs":"text-sm"}`,title:i.cube_name,children:i.cube_name}),(0,a.jsxs)("div",{className:`flex items-baseline tracking-wide ${r?"gap-1 text-[11px]":"gap-1.5 text-xs"}`,children:[(0,a.jsx)("span",{className:"inline-flex items-center text-slate-500 tabular-nums from-slate-50 to-slate-100 pr-1 py-0.5 rounded-sm whitespace-nowrap",title:i.owner_name,children:i.owner_name}),!r&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("span",{className:"text-slate-400 mx-0.5",children:"\xb7"}),(0,a.jsx)("span",{className:"text-slate-400 truncate",title:i.last_rb_symbol_name,children:i.last_rb_symbol_name})]})]})]}),(0,a.jsx)("div",{className:"w-16 text-right whitespace-nowrap",children:i.net_value.toFixed(4)}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${i.month_gain>=0?n.upColorTextTailwind:n.downColorTextTailwind}`,children:[i.month_gain>=0?"+":"",i.month_gain.toFixed(2),"%"]}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${i.daily_gain>=0?n.upColorTextTailwind:n.downColorTextTailwind}`,children:[i.daily_gain>=0?"+":"",i.daily_gain.toFixed(2),"%"]}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${n.downColorTextTailwind}`,children:[i.drawdown.toFixed(2),"%"]})]},e.index):null})})})})]})}},{"react/jsx-runtime":"8iOxN",react:"329PG","@tanstack/react-query":"7JJ8q","@tanstack/react-virtual":"1SXkB","~hooks/useXueqiuQuery":"d6ME5","react-custom-scrollbars-2":"fRm9B","~/hooks/useColorTheme":"cAvpQ","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],hmDL4:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r);var a=e("react/jsx-runtime"),s=e("react");n.interopDefault(s);var i=e("@tanstack/react-query"),o=e("@tanstack/react-virtual"),l=e("~hooks/useXueqiuQuery"),c=e("react-custom-scrollbars-2"),u=e("~/hooks/useColorTheme");r.default=({enabled:e,onCubeClick:t,isMiniMode:r=!1})=>{let{theme:n}=(0,u.useColorTheme)(),d=(0,s.useRef)(null),f=async({pageParam:e=1,queryKey:t})=>{let[r,{category:n,size:a}]=t,s=await (0,l.xueqiuQueryFn)(r,{category:n,page:e,size:a}),i=s?.data?.list||s.list||[];return{list:i}},{data:m,fetchNextPage:p,hasNextPage:h,isFetchingNextPage:x}=(0,i.useInfiniteQuery)({queryKey:["cube_rank_list",{category:"newTop",size:20}],queryFn:f,getNextPageParam:(e,t)=>20===e.list.length?t.length+1:void 0,initialPageParam:1,enabled:e}),g=(0,s.useMemo)(()=>m?.pages.flatMap(e=>e.list)??[],[m]),y=h?g.length+1:g.length,v=r?44:56,b=(0,o.useVirtualizer)({count:y,getScrollElement:()=>d.current?.view||null,estimateSize:()=>v,overscan:1});return(0,a.jsxs)("div",{className:"h-full flex flex-col",children:[(0,a.jsx)("div",{className:`flex items-center border-b border-gray-200 bg-white sticky z-10 font-medium ${r?"py-2 px-2 text-xs":"py-2 px-4 text-sm"}`,children:(0,a.jsxs)("div",{className:"flex w-[96%]",children:[(0,a.jsx)("div",{className:"flex-1 text-left text-gray-700 whitespace-nowrap pr-2",children:"\u7ec4\u5408\u540d\u79f0"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u51c0\u503c"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u6708\u6536\u76ca"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u65e5\u6536\u76ca"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u65b0\u9ad8\u6b21\u6570"})]})}),(0,a.jsx)("div",{className:"flex-grow",style:{paddingBottom:"36px"},children:(0,a.jsx)(c.Scrollbars,{ref:d,autoHide:!0,children:(0,a.jsx)("div",{style:{height:`${b.getTotalSize()}px`,width:"96%",position:"relative"},children:b.getVirtualItems().map(e=>{let s=e.index>g.length-1;if(s)return(0,a.jsx)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center justify-center text-sm text-gray-500 ${h?"cursor-pointer hover:text-blue-500":""}`,onClick:()=>{h&&!x&&p()},children:x?"\u52a0\u8f7d\u4e2d...":h?"\u70b9\u51fb\u52a0\u8f7d\u66f4\u591a":"\u6ca1\u6709\u66f4\u591a\u4e86"},e.index);let i=g[e.index];return i?(0,a.jsxs)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center hover:bg-gray-50 border-b border-gray-100 cursor-pointer ${r?"px-2 py-1 text-xs":"px-4 py-2 text-sm"}`,onClick:()=>t?.(i.cube_symbol,i.cube_name),children:[(0,a.jsxs)("div",{className:"flex-1 min-w-0 pr-2",children:[(0,a.jsx)("div",{className:`truncate font-medium mb-0.5 tracking-wide ${r?"text-xs":"text-sm"}`,title:i.cube_name,children:i.cube_name}),(0,a.jsxs)("div",{className:`flex items-baseline tracking-wide ${r?"gap-1 text-[11px]":"gap-1.5 text-xs"}`,children:[(0,a.jsx)("span",{className:"inline-flex items-center text-slate-500 tabular-nums from-slate-50 to-slate-100 pr-1 py-0.5 rounded-sm whitespace-nowrap",title:i.owner_name,children:i.owner_name}),!r&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("span",{className:"text-slate-400 mx-0.5",children:"\xb7"}),(0,a.jsx)("span",{className:"text-slate-400 truncate",title:i.last_rb_symbol_name,children:i.last_rb_symbol_name})]})]})]}),(0,a.jsx)("div",{className:"w-16 text-right whitespace-nowrap",children:i.net_value.toFixed(4)}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${i.month_gain>=0?n.upColorTextTailwind:n.downColorTextTailwind}`,children:[i.month_gain>=0?"+":"",i.month_gain.toFixed(2),"%"]}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${i.daily_gain>=0?n.upColorTextTailwind:n.downColorTextTailwind}`,children:[i.daily_gain>=0?"+":"",i.daily_gain.toFixed(2),"%"]}),(0,a.jsxs)("div",{className:"w-16 text-right whitespace-nowrap text-gray-500",children:[i.new_top_times,"\u6b21"]})]},e.index):null})})})})]})}},{"react/jsx-runtime":"8iOxN",react:"329PG","@tanstack/react-query":"7JJ8q","@tanstack/react-virtual":"1SXkB","~hooks/useXueqiuQuery":"d6ME5","react-custom-scrollbars-2":"fRm9B","~/hooks/useColorTheme":"cAvpQ","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],bIsc5:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r);var a=e("react/jsx-runtime"),s=e("react");n.interopDefault(s);var i=e("@tanstack/react-query"),o=e("@tanstack/react-virtual"),l=e("~hooks/useXueqiuQuery"),c=e("react-custom-scrollbars-2"),u=e("~/hooks/useColorTheme");r.default=({enabled:e,onCubeClick:t,isMiniMode:r=!1})=>{let{theme:n}=(0,u.useColorTheme)(),d=(0,s.useRef)(null),f=async({pageParam:e=1,queryKey:t})=>{let[r,{category:n,size:a}]=t,s=await (0,l.xueqiuQueryFn)(r,{category:n,page:e,size:a}),i=s?.data?.list||s.list||[];return{list:i}},{data:m,fetchNextPage:p,hasNextPage:h,isFetchingNextPage:x}=(0,i.useInfiniteQuery)({queryKey:["cube_rank_list",{category:"influence",size:20}],queryFn:f,getNextPageParam:(e,t)=>20===e.list.length?t.length+1:void 0,initialPageParam:1,enabled:e}),g=(0,s.useMemo)(()=>m?.pages.flatMap(e=>e.list)??[],[m]),y=h?g.length+1:g.length,v=r?44:56,b=(0,o.useVirtualizer)({count:y,getScrollElement:()=>d.current?.view||null,estimateSize:()=>v,overscan:1});return(0,a.jsxs)("div",{className:"h-full flex flex-col",children:[(0,a.jsx)("div",{className:`flex items-center border-b border-gray-200 bg-white sticky z-10 font-medium ${r?"py-2 px-2 text-xs":"py-2 px-4 text-sm"}`,children:(0,a.jsxs)("div",{className:"flex w-[96%]",children:[(0,a.jsx)("div",{className:"flex-1 text-left text-gray-700 whitespace-nowrap pr-2",children:"\u7ec4\u5408\u540d\u79f0"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u51c0\u503c"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u6708\u6536\u76ca"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u65e5\u6536\u76ca"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u8bc4\u5206"})]})}),(0,a.jsx)("div",{className:"flex-grow",style:{paddingBottom:"36px"},children:(0,a.jsx)(c.Scrollbars,{ref:d,autoHide:!0,children:(0,a.jsx)("div",{style:{height:`${b.getTotalSize()}px`,width:"96%",position:"relative"},children:b.getVirtualItems().map(e=>{let s=e.index>g.length-1;if(s)return(0,a.jsx)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center justify-center text-sm text-gray-500 ${h?"cursor-pointer hover:text-blue-500":""}`,onClick:()=>{h&&!x&&p()},children:x?"\u52a0\u8f7d\u4e2d...":h?"\u70b9\u51fb\u52a0\u8f7d\u66f4\u591a":"\u6ca1\u6709\u66f4\u591a\u4e86"},e.index);let i=g[e.index];return i?(0,a.jsxs)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center hover:bg-gray-50 border-b border-gray-100 cursor-pointer ${r?"px-2 py-1 text-xs":"px-4 py-2 text-sm"}`,onClick:()=>t?.(i.cube_symbol,i.cube_name),children:[(0,a.jsxs)("div",{className:"flex-1 min-w-0 pr-2",children:[(0,a.jsx)("div",{className:`truncate font-medium mb-0.5 tracking-wide ${r?"text-xs":"text-sm"}`,title:i.cube_name,children:i.cube_name}),(0,a.jsxs)("div",{className:`flex items-baseline tracking-wide ${r?"gap-1 text-[11px]":"gap-1.5 text-xs"}`,children:[(0,a.jsx)("span",{className:"inline-flex items-center text-slate-500 tabular-nums from-slate-50 to-slate-100 pr-1 py-0.5 rounded-sm whitespace-nowrap",title:i.owner_name,children:i.owner_name}),!r&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("span",{className:"text-slate-400 mx-0.5",children:"\xb7"}),(0,a.jsx)("span",{className:"text-slate-400 truncate",title:i.last_rb_symbol_name,children:i.last_rb_symbol_name})]})]})]}),(0,a.jsx)("div",{className:"w-16 text-right whitespace-nowrap",children:i.net_value.toFixed(4)}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${i.month_gain>=0?n.upColorTextTailwind:n.downColorTextTailwind}`,children:[i.month_gain>=0?"+":"",i.month_gain.toFixed(2),"%"]}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${i.daily_gain>=0?n.upColorTextTailwind:n.downColorTextTailwind}`,children:[i.daily_gain>=0?"+":"",i.daily_gain.toFixed(2),"%"]}),(0,a.jsx)("div",{className:"w-16 text-right whitespace-nowrap",children:i.score.toFixed(2)})]},e.index):null})})})})]})}},{"react/jsx-runtime":"8iOxN",react:"329PG","@tanstack/react-query":"7JJ8q","@tanstack/react-virtual":"1SXkB","~hooks/useXueqiuQuery":"d6ME5","react-custom-scrollbars-2":"fRm9B","~/hooks/useColorTheme":"cAvpQ","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"7AHrc":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r);var a=e("react/jsx-runtime"),s=e("react");n.interopDefault(s);var i=e("@tanstack/react-query"),o=e("@tanstack/react-virtual"),l=e("~hooks/useXueqiuQuery"),c=e("react-custom-scrollbars-2"),u=e("~/hooks/useColorTheme"),d=e("../stock-components/major-indicator");r.default=({enabled:e,onCubeClick:t,isMiniMode:r=!1})=>{let{theme:n}=(0,u.useColorTheme)(),f=(0,s.useRef)(null),m=async({pageParam:e=1,queryKey:t})=>{let[r,{category:n,size:a}]=t,s=await (0,l.xueqiuQueryFn)(r,{category:n,page:e,size:a}),i=s?.data?.list||s.list||[];return{list:i}},{data:p,fetchNextPage:h,hasNextPage:x,isFetchingNextPage:g}=(0,i.useInfiniteQuery)({queryKey:["cube_rank_list",{category:"active",size:20}],queryFn:m,getNextPageParam:(e,t)=>20===e.list.length?t.length+1:void 0,initialPageParam:1,enabled:e}),y=(0,s.useMemo)(()=>p?.pages.flatMap(e=>e.list)??[],[p]),v=x?y.length+1:y.length,b=r?44:56,w=(0,o.useVirtualizer)({count:v,getScrollElement:()=>f.current?.view||null,estimateSize:()=>b,overscan:1});return(0,a.jsxs)("div",{className:"h-full flex flex-col",children:[(0,a.jsx)("div",{className:`flex items-center border-b border-gray-200 bg-white sticky z-10 font-medium ${r?"py-2 px-2 text-xs":"py-2 px-4 text-sm"}`,children:(0,a.jsxs)("div",{className:"flex w-[96%]",children:[(0,a.jsx)("div",{className:"flex-1 text-left text-gray-700 whitespace-nowrap pr-2",children:"\u7ec4\u5408\u540d\u79f0"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u51c0\u503c"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u6708\u6536\u76ca"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u65e5\u6536\u76ca"}),(0,a.jsx)("div",{className:"w-16 text-right text-gray-700 whitespace-nowrap",children:"\u8bc4\u5206"})]})}),(0,a.jsx)("div",{className:"flex-grow",style:{paddingBottom:"36px"},children:(0,a.jsx)(c.Scrollbars,{ref:f,autoHide:!0,children:(0,a.jsx)("div",{style:{height:`${w.getTotalSize()}px`,width:"96%",position:"relative"},children:w.getVirtualItems().map(e=>{let s=e.index>y.length-1;if(s)return(0,a.jsx)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center justify-center text-sm text-gray-500 ${x?"cursor-pointer hover:text-blue-500":""}`,onClick:()=>{x&&!g&&h()},children:g?"\u52a0\u8f7d\u4e2d...":x?"\u70b9\u51fb\u52a0\u8f7d\u66f4\u591a":"\u6ca1\u6709\u66f4\u591a\u4e86"},e.index);let i=y[e.index];return i?(0,a.jsxs)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center hover:bg-gray-50 border-b border-gray-100 cursor-pointer ${r?"px-2 py-1 text-xs":"px-4 py-2 text-sm"}`,onClick:()=>t?.(i.cube_symbol,i.cube_name),children:[(0,a.jsxs)("div",{className:"flex-1 min-w-0 pr-2",children:[(0,a.jsx)("div",{className:`truncate font-medium mb-0.5 tracking-wide ${r?"text-xs":"text-sm"}`,title:i.cube_name,children:i.cube_name}),(0,a.jsxs)("div",{className:`flex items-baseline tracking-wide ${r?"gap-1 text-[11px]":"gap-1.5 text-xs"}`,children:[(0,a.jsx)("span",{className:"inline-flex items-center text-slate-500 tabular-nums from-slate-50 to-slate-100 pr-1 py-0.5 rounded-sm whitespace-nowrap",title:i.owner_name,children:i.owner_name}),!r&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("span",{className:"text-slate-400 mx-0.5",children:"\xb7"}),(0,a.jsx)("span",{className:"text-slate-400 truncate",title:i.last_rb_symbol_name,children:i.last_rb_symbol_name})]})]})]}),(0,a.jsx)("div",{className:"w-16 text-right whitespace-nowrap",children:(0,d.trimZero)(i.net_value.toFixed(4))}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${i.month_gain>=0?n.upColorTextTailwind:n.downColorTextTailwind}`,children:[i.month_gain>=0?"+":"",(0,d.trimZero)(i.month_gain.toFixed(2)),"%"]}),(0,a.jsxs)("div",{className:`w-16 text-right whitespace-nowrap ${i.daily_gain>=0?n.upColorTextTailwind:n.downColorTextTailwind}`,children:[i.daily_gain>=0?"+":"",(0,d.trimZero)(i.daily_gain.toFixed(2)),"%"]}),(0,a.jsx)("div",{className:"w-16 text-right whitespace-nowrap",children:(0,d.trimZero)(i.score.toFixed(2))})]},e.index):null})})})})]})}},{"react/jsx-runtime":"8iOxN",react:"329PG","@tanstack/react-query":"7JJ8q","@tanstack/react-virtual":"1SXkB","~hooks/useXueqiuQuery":"d6ME5","react-custom-scrollbars-2":"fRm9B","~/hooks/useColorTheme":"cAvpQ","../stock-components/major-indicator":"5PuVI","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],jDITS:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r);var a=e("react/jsx-runtime"),s=e("react");n.interopDefault(s);var i=e("@tanstack/react-query"),o=e("@tanstack/react-virtual"),l=e("~hooks/useXueqiuQuery"),c=e("react-custom-scrollbars-2"),u=e("~/hooks/useColorTheme");r.default=({enabled:e,onCubeClick:t,type:r,isMiniMode:n=!1})=>{let{theme:d}=(0,u.useColorTheme)(),f=(0,s.useRef)(null),m=async({pageParam:e=1})=>{let t=await (0,l.xueqiuQueryFn)("cube_ring_list",{page:e,size:20,type:r}),n=t?.data?.list||t?.list||[];return{list:n}},{data:p,fetchNextPage:h,hasNextPage:x,isFetchingNextPage:g}=(0,i.useInfiniteQuery)({queryKey:["cube_ring_list",r],queryFn:m,getNextPageParam:(e,t)=>20===e.list.length?t.length+1:void 0,initialPageParam:1,enabled:e}),y=(0,s.useMemo)(()=>p?.pages.flatMap(e=>e.list)??[],[p]),v=x?y.length+1:y.length,b=n?44:56,w=(0,o.useVirtualizer)({count:v,getScrollElement:()=>f.current?.view||null,estimateSize:()=>b,overscan:1});return(0,a.jsxs)("div",{className:"h-full flex flex-col",children:[(0,a.jsx)("div",{className:`flex items-center border-b border-gray-200 bg-white sticky z-10 font-medium ${n?"py-2 px-2 text-xs":"py-2 px-4 text-sm"}`,children:(0,a.jsxs)("div",{className:"flex w-[96%]",children:[(0,a.jsx)("div",{className:"flex-1 text-left text-gray-700 whitespace-nowrap",children:"\u7ec4\u5408\u540d\u79f0"}),(0,a.jsx)("div",{className:`text-right text-gray-700 whitespace-nowrap ${n?"w-16":"w-20"}`,children:"\u51c0\u503c"}),(0,a.jsx)("div",{className:`text-right text-gray-700 whitespace-nowrap ${n?"w-16":"w-20"}`,children:"\u5e74\u6da8\u5e45"}),(0,a.jsx)("div",{className:`text-right text-gray-700 whitespace-nowrap ${n?"w-16":"w-20"}`,children:"\u5468\u6da8\u5e45"}),(0,a.jsx)("div",{className:`text-right text-gray-700 whitespace-nowrap ${n?"w-16":"w-20"}`,children:"\u65e5\u6da8\u5e45"})]})}),(0,a.jsx)("div",{className:"flex-grow",style:{paddingBottom:`${n?28:36}px`},children:(0,a.jsx)(c.Scrollbars,{ref:f,autoHide:!0,children:(0,a.jsx)("div",{style:{height:`${w.getTotalSize()}px`,width:"96%",position:"relative"},children:w.getVirtualItems().map(e=>{let r=e.index>y.length-1;if(r)return(0,a.jsx)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center justify-center text-sm text-gray-500 ${x?"cursor-pointer hover:text-blue-500":""}`,onClick:()=>{x&&!g&&h()},children:g?"\u52a0\u8f7d\u4e2d...":x?"\u70b9\u51fb\u52a0\u8f7d\u66f4\u591a":"\u6ca1\u6709\u66f4\u591a\u4e86"},e.index);let s=y[e.index];return s?(0,a.jsxs)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`relative flex items-center border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${n?"px-2 py-1 text-xs":"px-4 py-2 text-sm"}`,onClick:()=>t?.(s.symbol,s.cube_name),children:[(0,a.jsxs)("div",{className:"flex-1 min-w-0 pr-2",children:[(0,a.jsx)("div",{className:`truncate font-medium mb-0.5 tracking-wide ${n?"text-xs":"text-sm"}`,title:s.cube_name,children:s.cube_name}),(0,a.jsxs)("div",{className:`flex items-baseline gap-1.5 tracking-wide ${n?"text-[11px]":"text-xs"}`,children:[(0,a.jsx)("span",{className:"inline-flex items-center text-slate-500 tabular-nums pr-1 py-0.5 rounded-sm whitespace-nowrap",title:s.screen_name,children:s.screen_name}),!n&&(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)("span",{className:"text-slate-400 mx-0.5",children:"\xb7"}),(0,a.jsxs)("span",{className:"text-slate-400 truncate",title:`${s.recommend_count}\u4eba\u63a8\u8350`,children:[s.recommend_count,"\u4eba\u63a8\u8350"]})]})]})]}),(0,a.jsx)("div",{className:`text-right whitespace-nowrap ${n?"w-16":"w-20"}`,children:(0,a.jsx)("div",{className:`font-medium tabular-nums ${n?"text-xs":"text-sm"}`,children:s.net_value?.toFixed(4)})}),(0,a.jsx)("div",{className:`text-right whitespace-nowrap ${n?"w-16":"w-20"}`,children:(0,a.jsxs)("div",{className:`tabular-nums ${n?"text-xs":"text-sm"} ${s.year_gain>=0?d.upColorTextTailwind:d.downColorTextTailwind}`,children:[(s.year_gain>=0?"+":"")+s.year_gain?.toFixed(2),"%"]})}),(0,a.jsx)("div",{className:`text-right whitespace-nowrap ${n?"w-16":"w-20"}`,children:(0,a.jsxs)("div",{className:`tabular-nums ${n?"text-xs":"text-sm"} ${s.week_gain>=0?d.upColorTextTailwind:d.downColorTextTailwind}`,children:[(s.week_gain>=0?"+":"")+s.week_gain?.toFixed(2),"%"]})}),(0,a.jsx)("div",{className:`text-right whitespace-nowrap ${n?"w-16":"w-20"}`,children:(0,a.jsxs)("div",{className:`tabular-nums ${n?"text-xs":"text-sm"} ${s.daily_gain>=0?d.upColorTextTailwind:d.downColorTextTailwind}`,children:[(s.daily_gain>=0?"+":"")+s.daily_gain?.toFixed(2),"%"]})})]},e.index):null})})})})]})}},{"react/jsx-runtime":"8iOxN",react:"329PG","@tanstack/react-query":"7JJ8q","@tanstack/react-virtual":"1SXkB","~hooks/useXueqiuQuery":"d6ME5","react-custom-scrollbars-2":"fRm9B","~/hooks/useColorTheme":"cAvpQ","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],fYuZh:[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r);var a=e("react/jsx-runtime"),s=e("react");n.interopDefault(s);var i=e("@tanstack/react-query"),o=e("@tanstack/react-virtual"),l=e("~hooks/useXueqiuQuery"),c=e("react-custom-scrollbars-2"),u=e("~/hooks/useColorTheme");r.default=({enabled:e,level:t,onCubeClick:r,isMiniMode:n=!1})=>{let{theme:d}=(0,u.useColorTheme)(),f=(0,s.useRef)(null),m=async({pageParam:e=1})=>{let r=await (0,l.xueqiuQueryFn)("cube_arena_list",{page:e,count:20,level:t});return{list:r?.list||[],page:r?.page||1,maxPage:r?.maxPage||1}},{data:p,fetchNextPage:h,hasNextPage:x,isFetchingNextPage:g}=(0,i.useInfiniteQuery)({queryKey:["cube_arena_list",t],queryFn:m,getNextPageParam:e=>e.page<e.maxPage?e.page+1:void 0,initialPageParam:1,enabled:e}),y=(0,s.useMemo)(()=>p?.pages.flatMap(e=>e.list)??[],[p]),v=x?y.length+1:y.length,b=n?44:56,w=(0,o.useVirtualizer)({count:v,getScrollElement:()=>f.current?.view||null,estimateSize:()=>b,overscan:1}),k=e=>1===e?"\u2191":2===e?"\u2193":"-";return(0,a.jsxs)("div",{className:"h-full flex flex-col",children:[(0,a.jsx)("div",{className:`flex items-center border-b border-gray-200 bg-white sticky z-10 font-medium ${n?"py-2 px-2 text-xs":"py-2 px-4 text-sm"}`,children:(0,a.jsxs)("div",{className:"flex w-[96%]",children:[(0,a.jsx)("div",{className:"flex-1 text-left text-gray-700 whitespace-nowrap",children:"\u7ec4\u5408\u540d\u79f0"}),(0,a.jsx)("div",{className:"text-right text-gray-700 whitespace-nowrap w-20",children:"\u603b\u5206"}),(0,a.jsx)("div",{className:"text-right text-gray-700 whitespace-nowrap w-20",children:"\u6536\u76ca\u7387"}),(0,a.jsx)("div",{className:"text-right text-gray-700 whitespace-nowrap w-20",children:"\u6392\u540d"})]})}),(0,a.jsx)("div",{className:"flex-grow",style:{paddingBottom:`${n?28:36}px`},children:(0,a.jsx)(c.Scrollbars,{ref:f,autoHide:!0,children:(0,a.jsx)("div",{style:{height:`${w.getTotalSize()}px`,width:"96%",position:"relative"},children:w.getVirtualItems().map(e=>{let t=e.index>y.length-1;if(t)return(0,a.jsx)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center justify-center text-sm text-gray-500 ${x?"cursor-pointer hover:text-blue-500":""}`,onClick:()=>{x&&!g&&h()},children:g?"\u52a0\u8f7d\u4e2d...":x?"\u70b9\u51fb\u52a0\u8f7d\u66f4\u591a":"\u6ca1\u6709\u66f4\u591a\u4e86"},e.index);let s=y[e.index];return s?(0,a.jsxs)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`relative flex items-center border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${n?"px-2 py-1 text-xs":"px-4 py-2 text-sm"}`,onClick:()=>r?.(s.symbol,s.name),children:[(0,a.jsxs)("div",{className:"flex-1 min-w-0 pr-2",children:[(0,a.jsx)("div",{className:`truncate font-medium mb-0.5 tracking-wide ${n?"text-xs":"text-sm"}`,title:s.name,children:s.name}),(0,a.jsxs)("div",{className:`flex items-baseline tracking-wide ${n?"text-[11px]":"text-xs gap-1.5"}`,children:[(0,a.jsx)("span",{className:"inline-flex items-center text-slate-500 tabular-nums pr-1 py-0.5 rounded-sm whitespace-nowrap",title:s.owner.screen_name,children:s.owner.screen_name}),(0,a.jsx)("span",{className:"text-slate-400 mx-0.5",children:"\xb7"}),(0,a.jsxs)("span",{className:"text-slate-400 truncate",title:`${s.follower_count}\u4eba\u5173\u6ce8`,children:[s.follower_count,"\u4eba\u5173\u6ce8"]})]})]}),(0,a.jsx)("div",{className:"text-right whitespace-nowrap w-20",children:(0,a.jsx)("div",{className:"font-medium tabular-nums",children:s.total_score?.toFixed(1)})}),(0,a.jsx)("div",{className:"text-right whitespace-nowrap w-20",children:(0,a.jsxs)("div",{className:`tabular-nums ${n?"text-xs":"text-sm"} ${s.gain_on_level>=0?d.upColorTextTailwind:d.downColorTextTailwind}`,children:[(s.gain_on_level>=0?"+":"")+s.gain_on_level?.toFixed(2),"%"]})}),(0,a.jsx)("div",{className:"text-right whitespace-nowrap w-20",children:(0,a.jsxs)("div",{className:"flex items-center justify-end gap-1",children:[(0,a.jsx)("span",{className:`font-medium tabular-nums ${n?"text-xs":"text-sm"}`,children:s.rank}),(0,a.jsx)("span",{className:`${n?"text-[10px]":"text-xs"} ${1===s.trend?d.upColorTextTailwind:2===s.trend?d.downColorTextTailwind:"text-gray-400"}`,children:k(s.trend)})]})})]},e.index):null})})})})]})}},{"react/jsx-runtime":"8iOxN",react:"329PG","@tanstack/react-query":"7JJ8q","@tanstack/react-virtual":"1SXkB","~hooks/useXueqiuQuery":"d6ME5","react-custom-scrollbars-2":"fRm9B","~/hooks/useColorTheme":"cAvpQ","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"94e0Z":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r);var a=e("react/jsx-runtime"),s=e("react");n.interopDefault(s);var i=e("@tanstack/react-query"),o=e("@tanstack/react-virtual"),l=e("~hooks/useXueqiuQuery"),c=e("react-custom-scrollbars-2"),u=e("~/hooks/useColorTheme");r.default=({enabled:e,type:t,onStockClick:r,isMiniMode:n=!1})=>{let{theme:d}=(0,u.useColorTheme)(),f=(0,s.useRef)(null),m=async({pageParam:e=1})=>{let r=await (0,l.xueqiuQueryFn)("rebalancing_hot_list",{page:e,size:20,type:t}),n=r?.data?.list||r?.list||[];return{list:n}},{data:p,fetchNextPage:h,hasNextPage:x,isFetchingNextPage:g}=(0,i.useInfiniteQuery)({queryKey:["rebalancing_hot_list",t],queryFn:m,getNextPageParam:(e,t)=>20===e.list.length?t.length+1:void 0,initialPageParam:1,enabled:e}),y=(0,s.useMemo)(()=>p?.pages.flatMap(e=>e.list)??[],[p]),v=x?y.length+1:y.length,b=n?44:56,w=(0,o.useVirtualizer)({count:v,getScrollElement:()=>f.current?.view||null,estimateSize:()=>b,overscan:1});return(0,a.jsxs)("div",{className:"h-full flex flex-col",children:[(0,a.jsx)("div",{className:`flex items-center border-b border-gray-200 bg-white sticky z-10 font-medium ${n?"py-2 px-2 text-xs":"py-2 px-4 text-sm"}`,children:(0,a.jsxs)("div",{className:"flex w-[96%]",children:[(0,a.jsx)("div",{className:"text-center text-gray-700 whitespace-nowrap w-10",children:"\u6392\u540d"}),(0,a.jsx)("div",{className:"flex-auto text-left text-gray-700 whitespace-nowrap",children:"\u80a1\u7968\u540d\u79f0"}),(0,a.jsx)("div",{className:"text-right text-gray-700 whitespace-nowrap w-20",children:"\u6700\u65b0\u4ef7"}),(0,a.jsx)("div",{className:"text-right text-gray-700 whitespace-nowrap w-20",children:"\u6da8\u8dcc\u5e45"}),(0,a.jsx)("div",{className:"text-right text-gray-700 whitespace-nowrap w-20",children:"\u8c03\u4ed3\u70ed\u5ea6"})]})}),(0,a.jsx)("div",{className:"flex-grow",style:{paddingBottom:`${n?28:36}px`},children:(0,a.jsx)(c.Scrollbars,{ref:f,autoHide:!0,children:(0,a.jsx)("div",{style:{height:`${w.getTotalSize()}px`,width:"96%",position:"relative"},children:w.getVirtualItems().map(e=>{let t=e.index>y.length-1;if(t)return(0,a.jsx)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center justify-center text-sm text-gray-500 ${x?"cursor-pointer hover:text-blue-500":""}`,onClick:()=>{x&&!g&&h()},children:g?"\u52a0\u8f7d\u4e2d...":x?"\u70b9\u51fb\u52a0\u8f7d\u66f4\u591a":"\u6ca1\u6709\u66f4\u591a\u4e86"},e.index);let s=y[e.index];return s?(0,a.jsxs)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`relative flex items-center border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${n?"px-2 py-1 text-xs":"px-4 py-2 text-sm"}`,onClick:()=>r?.(s.symbol),children:[(0,a.jsx)("div",{className:`text-center font-medium tabular-nums whitespace-nowrap w-10 ${n?"text-xs":"text-sm"}`,children:s.rank}),(0,a.jsxs)("div",{className:"flex-auto min-w-0 pr-2",children:[(0,a.jsx)("div",{className:`truncate font-medium mb-0.5 tracking-wide ${n?"text-xs":"text-sm"}`,title:s.name,children:s.name}),(0,a.jsx)("div",{className:`text-slate-400 truncate tracking-wide ${n?"text-[11px]":"text-xs"}`,title:s.symbol,children:s.symbol})]}),(0,a.jsx)("div",{className:"w-20 text-right",children:(0,a.jsx)("div",{className:`font-medium tabular-nums ${n?"text-xs":"text-sm"}`,children:s.current.toFixed(2)})}),(0,a.jsx)("div",{className:"w-20 text-right",children:(0,a.jsxs)("div",{className:`font-medium tabular-nums ${n?"text-xs":"text-sm"} ${s.percent>=0?d.upColorTextTailwind:d.downColorTextTailwind}`,children:[s.percent>=0?"+":"",s.percent.toFixed(2),"%"]})}),(0,a.jsx)("div",{className:"w-20 text-right",children:(0,a.jsx)("div",{className:`font-medium tabular-nums ${n?"text-xs":"text-sm"}`,children:s.trade_score})})]},e.index):null})})})})]})}},{"react/jsx-runtime":"8iOxN",react:"329PG","@tanstack/react-query":"7JJ8q","@tanstack/react-virtual":"1SXkB","~hooks/useXueqiuQuery":"d6ME5","react-custom-scrollbars-2":"fRm9B","~/hooks/useColorTheme":"cAvpQ","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}],"7XkM8":[function(e,t,r){var n=e("@parcel/transformer-js/src/esmodule-helpers.js");n.defineInteropFlag(r);var a=e("react/jsx-runtime"),s=e("react");n.interopDefault(s);var i=e("@tanstack/react-query"),o=e("@tanstack/react-virtual"),l=e("~hooks/useXueqiuQuery"),c=e("react-custom-scrollbars-2"),u=e("~/hooks/useColorTheme");r.default=({enabled:e,onCubeClick:t,onStockClick:r,isMiniMode:n=!1})=>{let{theme:d}=(0,u.useColorTheme)(),f=(0,s.useRef)(null),m=async({pageParam:e=1})=>{let t=await (0,l.xueqiuQueryFn)("master_rebalancing_list",{page:e,size:20}),r=t?.data?.list||t?.list||[];return{list:r}},{data:p,fetchNextPage:h,hasNextPage:x,isFetchingNextPage:g}=(0,i.useInfiniteQuery)({queryKey:["master_rebalancing_list"],queryFn:m,getNextPageParam:(e,t)=>20===e.list.length?t.length+1:void 0,initialPageParam:1,enabled:e}),y=(0,s.useMemo)(()=>p?.pages.flatMap(e=>e.list)??[],[p]),v=x?y.length+1:y.length,b=n?58:72,w=(0,o.useVirtualizer)({count:v,getScrollElement:()=>f.current?.view||null,estimateSize:()=>b,overscan:1});return(0,a.jsxs)("div",{className:"h-full flex flex-col",children:[(0,a.jsx)("div",{className:`flex items-center border-b border-gray-200 bg-white sticky z-10 font-medium ${n?"py-2 px-2 text-xs":"py-2 px-4 text-sm"}`,children:(0,a.jsxs)("div",{className:"flex w-[96%]",children:[(0,a.jsx)("div",{className:"flex-1 text-left text-gray-700 whitespace-nowrap",children:"\u7ec4\u5408/\u8c03\u4ed3"}),(0,a.jsx)("div",{className:"text-right text-gray-700 whitespace-nowrap w-16",children:"\u603b\u6536\u76ca"}),(0,a.jsx)("div",{className:"text-right text-gray-700 whitespace-nowrap w-16",children:"\u6708\u6536\u76ca"}),(0,a.jsx)("div",{className:"text-right text-gray-700 whitespace-nowrap w-16",children:"\u5173\u6ce8\u4eba\u6570"})]})}),(0,a.jsx)("div",{className:"flex-grow",style:{paddingBottom:`${n?28:36}px`},children:(0,a.jsx)(c.Scrollbars,{ref:f,autoHide:!0,children:(0,a.jsx)("div",{style:{height:`${w.getTotalSize()}px`,width:"96%",position:"relative"},children:w.getVirtualItems().map(e=>{let s=e.index>y.length-1;if(s)return(0,a.jsx)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`flex items-center justify-center text-sm text-gray-500 ${x?"cursor-pointer hover:text-blue-500":""}`,onClick:()=>{x&&!g&&h()},children:g?"\u52a0\u8f7d\u4e2d...":x?"\u70b9\u51fb\u52a0\u8f7d\u66f4\u591a":"\u6ca1\u6709\u66f4\u591a\u4e86"},e.index);let i=y[e.index];return i?(0,a.jsxs)("div",{style:{position:"absolute",top:0,left:0,width:"100%",height:`${e.size}px`,transform:`translateY(${e.start}px)`},className:`relative flex flex-col border-b border-gray-100 hover:bg-gray-50 ${n?"px-2 py-1":"px-4 py-1.5"}`,children:[(0,a.jsxs)("div",{className:"flex items-center",children:[(0,a.jsx)("div",{className:"flex-1 min-w-0",children:(0,a.jsx)("div",{className:`truncate font-medium cursor-pointer hover:text-blue-500 tracking-wide ${n?"text-xs":"text-sm"}`,title:i.cube_name,onClick:()=>t?.(i.cube_symbol,i.cube_name),children:i.cube_name})}),(0,a.jsx)("div",{className:"text-right whitespace-nowrap w-16",children:(0,a.jsxs)("div",{className:`font-medium tabular-nums ${n?"text-xs":"text-sm"} ${i.total_percent>=0?d.upColorTextTailwind:d.downColorTextTailwind}`,children:[i.total_percent>=0?"+":"",i.total_percent.toFixed(2),"%"]})}),(0,a.jsx)("div",{className:"text-right whitespace-nowrap w-16",children:(0,a.jsxs)("div",{className:`font-medium tabular-nums ${n?"text-xs":"text-sm"} ${i.month_percent>=0?d.upColorTextTailwind:d.downColorTextTailwind}`,children:[i.month_percent>=0?"+":"",i.month_percent.toFixed(2),"%"]})}),(0,a.jsx)("div",{className:"text-right whitespace-nowrap w-16",children:(0,a.jsx)("div",{className:`text-gray-500 tabular-nums ${n?"text-xs":"text-sm"}`,children:i.follower_count})})]}),(0,a.jsxs)("div",{className:`flex flex-wrap items-center gap-1 ${n?"mt-0.5":"mt-1"}`,children:[(0,a.jsx)("span",{className:`inline-flex items-center text-slate-500 tabular-nums pr-1 py-0.5 rounded-sm whitespace-nowrap tracking-wide ${n?"text-[11px] hidden":"text-xs"}`,title:i.owner.screen_name,children:i.owner.screen_name}),i.rebalancing.map((e,t)=>(0,a.jsxs)("div",{className:`inline-flex items-center gap-0.5 bg-gray-50 rounded border border-gray-100 cursor-pointer hover:bg-gray-100 ${n?"pr-1 py-px":"pr-1.5 py-0.5"}`,onClick:()=>r?.(e.stock_symbol,{id:e.id,cubeSymbol:i.cube_symbol}),children:[(0,a.jsx)("span",{className:`font-medium tracking-wide ${n?"text-[11px]":"text-xs"}`,children:e.stock_name}),(0,a.jsxs)("span",{className:`text-gray-400 tracking-wide ${n?"text-[11px]":"text-xs"}`,children:[e.weight,"%"]})]},`${e.stock_symbol}-${t}`))]})]},e.index):null})})})})]})}},{"react/jsx-runtime":"8iOxN",react:"329PG","@tanstack/react-query":"7JJ8q","@tanstack/react-virtual":"1SXkB","~hooks/useXueqiuQuery":"d6ME5","react-custom-scrollbars-2":"fRm9B","~/hooks/useColorTheme":"cAvpQ","@parcel/transformer-js/src/esmodule-helpers.js":"cHUbl"}]},[],null,"parcelRequire5c36"),globalThis.define=t;