(()=>{"use strict";var e,t,a,l={1939:function(e,t,a){var l,n=this&&this.__createBinding||(Object.create?function(e,t,a,l){void 0===l&&(l=a);var n=Object.getOwnPropertyDescriptor(t,a);n&&!("get"in n?!t.__esModule:n.writable||n.configurable)||(n={enumerable:!0,get:function(){return t[a]}}),Object.defineProperty(e,l,n)}:function(e,t,a,l){void 0===l&&(l=a),e[l]=t[a]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(l=function(e){return l=Object.getOwnPropertyNames||function(e){var t=[];for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[t.length]=a);return t},l(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a=l(e),o=0;o<a.length;o++)"default"!==a[o]&&n(t,e,a[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.Complete=function(){const{t:e}=(0,m.useTranslation)("onboarding.complete"),t=(0,d.useTheme)(),a=(0,b.normalizedBrowserName)((new f.UAParser).getBrowser().name),l=O(a),n="safari"===a?["*://*/*"]:["<all_urls>"],[r,o]=(0,u.useState)(!1),[i,c]=(0,u.useState)(null),w=(0,u.useCallback)((async()=>{const e=await s.default.permissions.contains({origins:n});c(e)}),[c]),P=(0,u.useCallback)((async()=>{const e=await s.default.permissions.request({origins:n});o(e),c(e)}),[c,o]);(0,u.useEffect)((()=>{null===i&&w()}),[i,w]);const C=!0===i;return u.default.createElement(g.OnboardingPage,null,u.default.createElement(g.Header,null,u.default.createElement(g.HeaderContent,null,u.default.createElement(p.Heading.Huge,null,e("title")),u.default.createElement(p.Paragraph.Regular,{style:{width:"80%"}},e("subtitle")))),(!1===i||r)&&u.default.createElement(E,null,u.default.createElement(y,null,u.default.createElement(p.Heading.Regular,null,e("permissions.title")),u.default.createElement(p.Paragraph.Small,null,e("permissions.content")),u.default.createElement(p.Button.Primary,{onClick:P,disabled:r,style:{marginTop:"15px"}},u.default.createElement(x,null,r?u.default.createElement(p.Icon,{name:"CircleCheck",color:"white",size:22}):u.default.createElement(p.Icon,{name:"CircleCheckRegular",color:"rgba(255, 255, 255, 0.7)",size:22})),e("permissions.request")))),u.default.createElement(E,null,u.default.createElement(y,null,u.default.createElement(p.Heading.Regular,null,e(`guide.${a}.title`)),u.default.createElement(p.Paragraph.Small,{style:{whiteSpace:"pre-line"}},u.default.createElement(h.Trans,{i18nKey:`onboarding.complete.guide.${a}.content`,components:[u.default.createElement(v,null)]}))),u.default.createElement(_,{src:l.src,width:l.width})),"safari"===a?u.default.createElement(p.Paragraph.Small,{style:{marginTop:"60px"}},e("closeTab")):u.default.createElement(p.Button.Secondary,{style:{marginTop:"60px",alignSelf:"flex-start",color:t.colors.text.tint.purple},disabled:!C,onClick:()=>C&&window.close()},e("next"),"  →"))};const u=o(a(6540)),c=i(a(1479)),d=a(7437),s=i(a(6815)),f=a(7232),m=a(2117),p=a(2034),g=a(8336),h=a(2389),b=a(5215),E=(0,c.default)(p.Card)`
	padding: 30px;
	flex-direction: row;
	gap: 30px;
	align-items: center;
`,y=c.default.div`
	display: flex;
	flex-direction: column;
	gap: 15px;
	align-items: flex-start;
`,v=c.default.span`
	// Standard text colors use transparency, which makes emoji look off.
	color: black;
`,_=c.default.img`
	border-radius: 5px;
`,x=c.default.div`
	display: inline-block;
	vertical-align: bottom;
	margin: -4px 8px 2px -3px;
`,O=e=>{switch(e){case"chrome":default:return{src:"/images/guides/chrome-121-macos.png",width:265};case"firefox":return{src:"/images/guides/firefox-122-macos.png",width:220};case"safari":return{src:"/images/guides/safari-16.3-macos.png",width:220};case"edge":return{src:"/images/guides/edge-122-macos.png",width:265}}}},3480:function(e,t,a){var l=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.Welcome=function(){const{t:e}=(0,u.useTranslation)("onboarding.welcome"),t=(0,o.useTheme)(),a=(0,i.useNavigate)();return n.default.createElement(d.OnboardingPage,null,n.default.createElement(d.Header,null,n.default.createElement(d.HeaderContent,null,n.default.createElement(c.Heading.Huge,null,e("title")),n.default.createElement(c.Paragraph.Regular,null,e("subtitle")),n.default.createElement(c.Button.Primary,{style:{marginTop:"20px",alignSelf:"flex-start"},onClick:()=>a("/configure")},e("next"),"  →")),n.default.createElement("img",{src:"/images/Onboarding_Light.png",height:200})),n.default.createElement(s,null,n.default.createElement(f,{color:t.colors.text.tint.red},n.default.createElement(c.Icon,{name:"Hand",size:20}),n.default.createElement(c.Heading.Regular,null,e("infoCards.block.title"))),n.default.createElement(c.Paragraph.Small,null,e("infoCards.block.content"))),n.default.createElement(s,null,n.default.createElement(f,{color:t.colors.text.tint.blue},n.default.createElement(c.Icon,{name:"BarChart",size:20}),n.default.createElement(c.Heading.Regular,null,e("infoCards.track.title"))),n.default.createElement(c.Paragraph.Small,null,e("infoCards.track.content"))),n.default.createElement(s,null,n.default.createElement(f,{color:t.colors.text.tint.yellow},n.default.createElement(c.Icon,{name:"Science",size:20}),n.default.createElement(c.Heading.Regular,null,e("infoCards.science.title"))),n.default.createElement(c.Paragraph.Small,null,e("infoCards.science.content"))))};const n=l(a(6540)),r=l(a(1479)),o=a(7437),i=a(2648),u=a(2117),c=a(2034),d=a(8336),s=(0,r.default)(c.Card)`
	padding: 30px;
	gap: 10px;
`,f=r.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 15px;

	> * {
		color: ${e=>e.color} !important;
	}
`},8336:function(e,t,a){var l=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.HeaderContent=t.Header=t.OnboardingPage=void 0,t.default=function(){return n.default.createElement(i.ThemeProvider,null,n.default.createElement(m,null),n.default.createElement(r.RouterProvider,{router:p}))};const n=l(a(6540)),r=a(2648),o=l(a(1479)),i=a(2034),u=a(3480),c=a(9436),d=a(1939),s=o.default.div`
	top: 0;
	position: fixed;
	width: 100vw;
	z-index: 999;
`,f=o.default.div`
	position: relative;
	margin: 0 auto;
	padding-top: ${e=>e.theme.spaces.standard};
	max-width: ${e=>e.theme.sizes.pageWidth};
	background-color: ${e=>e.theme.colors.background.main};
`;function m(){return n.default.createElement(s,null,n.default.createElement(f,null,n.default.createElement(i.Logotype,null),n.default.createElement(i.Separator,null)))}t.OnboardingPage=(0,o.default)(i.PageContainer)`
	width: ${e=>e.theme.sizes.pageWidth};
	margin-top: 120px;
	margin-bottom: ${e=>e.theme.spaces.maximal};
`,t.Header=o.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	margin-top: ${e=>e.theme.spaces.double};
	margin-bottom: ${e=>e.theme.spaces.maximal};
	gap: ${e=>e.theme.spaces.standard};
`,t.HeaderContent=o.default.div`
	display: flex;
	flex-direction: column;
	gap: ${e=>e.theme.spaces.standard};
`;const p=(0,r.createHashRouter)([{path:"/welcome",Component:u.Welcome},{path:"/configure",Component:c.Configure},{path:"/complete",Component:d.Complete},{path:"*",element:n.default.createElement(r.Navigate,{to:"/welcome",replace:!0})}])},9436:function(e,t,a){var l,n=this&&this.__createBinding||(Object.create?function(e,t,a,l){void 0===l&&(l=a);var n=Object.getOwnPropertyDescriptor(t,a);n&&!("get"in n?!t.__esModule:n.writable||n.configurable)||(n={enumerable:!0,get:function(){return t[a]}}),Object.defineProperty(e,l,n)}:function(e,t,a,l){void 0===l&&(l=a),e[l]=t[a]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(l=function(e){return l=Object.getOwnPropertyNames||function(e){var t=[];for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[t.length]=a);return t},l(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a=l(e),o=0;o<a.length;o++)"default"!==a[o]&&n(t,e,a[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.Configure=function(){const{t:e}=(0,f.useTranslation)("onboarding.configure"),t=(0,c.useTheme)(),a=(0,d.useNavigate)(),{value:l,setValue:n,save:r,loading:o}=(0,m.useConfiguredWebsites)();(0,m.useAutosave)(r,o);const[i,s]=(0,u.useState)(!1),x=(l??[]).map((e=>e.host)),O=_.filter((({host:e})=>!x.includes(e))).slice(0,3),w=(0,u.useCallback)((e=>n([e,...l])),[n,l]),P=(0,u.useCallback)((e=>n(l.filter((t=>t.host!==e)))),[n,l]);return u.default.createElement(h.OnboardingPage,null,u.default.createElement(h.Header,{style:{marginBottom:"40px"}},u.default.createElement(h.HeaderContent,null,u.default.createElement(p.Heading.Huge,null,e("title")),u.default.createElement(p.Paragraph.Regular,{style:{whiteSpace:"pre-line"}},e("subtitle")),u.default.createElement(p.Button.Secondary,{style:{marginTop:"20px",alignSelf:"flex-start",color:t.colors.text.tint.purple},onClick:()=>l?.length>0&&a("/complete"),disabled:0===l?.length},e("next"),"  →"))),u.default.createElement(g.WebsiteSearchBar,{onResultsVisible:s,excludeHosts:x,onAdd:w}),u.default.createElement(y,{searchResultsVisible:i},0===l?.length?u.default.createElement(v,null,u.default.createElement(p.Paragraph.Regular,{style:{opacity:.5,whiteSpace:"pre-line",textAlign:"center"}},e("empty"))):u.default.createElement(b,null,l?.map((e=>u.default.createElement(g.Option,{key:e.host},u.default.createElement(p.FavIcon,{host:e.host}),u.default.createElement(p.Paragraph.Regular,{style:{flexGrow:1}},u.default.createElement(g.OptionTitle,null,e.name)," (",e.host,")"),u.default.createElement(E,{onClick:()=>P(e.host)},u.default.createElement(p.Icon,{name:"XMark",color:t.colors.text.secondary})))))),u.default.createElement(p.Label.Regular,{inset:!0,style:{paddingTop:"40px"}},e("suggestionsLabel")),u.default.createElement(b,null,O.map((e=>u.default.createElement(g.Option,{key:e.host,selectable:!0,onClick:()=>{const{keywords:t,...a}=e;w(a)}},u.default.createElement(p.FavIcon,{host:e.host}),u.default.createElement(p.Paragraph.Regular,{style:{flexGrow:1}},u.default.createElement(g.OptionTitle,null,e.name)),u.default.createElement(p.Icon,{name:"Add",color:"white",size:28})))))))};const u=o(a(6540)),c=a(7437),d=a(2648),s=i(a(1479)),f=a(2117),m=a(3003),p=a(2034),g=a(6138),h=a(8336),b=(0,s.default)(p.Card)`
	padding: 0;
	overflow: hidden;

	> div:not(:last-child) {
		border-bottom: ${e=>e.theme.transparentHairlineBorder};
	}
`,E=s.default.div`
	cursor: pointer;
	transition: 0.1s linear opacity;

	&:hover {
		opacity: 0.5;
	}
`,y=s.default.div`
	display: flex;
	flex-direction: column;
	gap: ${e=>e.theme.spaces.standard};

	opacity: ${e=>e.searchResultsVisible?"0.5":"1"};
	transition: 0.2s linear opacity;
	pointer-events: ${e=>e.searchResultsVisible?"none":"unset"};
`,v=s.default.div`
	min-height: 64px;
	display: flex;
	flex-basis: 100%;
	align-items: center;
	justify-content: center;
`,_=a(6105)},9681:function(e,t,a){var l=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const n=l(a(6540)),r=a(5338);a(2545);const o=l(a(8336));a(2117);const i=document.getElementById("root");(0,r.createRoot)(i).render(n.default.createElement(n.default.StrictMode,null,n.default.createElement(o.default,null)))}},n={};function r(e){var t=n[e];if(void 0!==t)return t.exports;var a=n[e]={id:e,loaded:!1,exports:{}};return l[e].call(a.exports,a,a.exports,r),a.loaded=!0,a.exports}r.m=l,r.amdO={},e=[],r.O=(t,a,l,n)=>{if(!a){var o=1/0;for(d=0;d<e.length;d++){for(var[a,l,n]=e[d],i=!0,u=0;u<a.length;u++)(!1&n||o>=n)&&Object.keys(r.O).every((e=>r.O[e](a[u])))?a.splice(u--,1):(i=!1,n<o&&(o=n));if(i){e.splice(d--,1);var c=l();void 0!==c&&(t=c)}}return t}n=n||0;for(var d=e.length;d>0&&e[d-1][2]>n;d--)e[d]=e[d-1];e[d]=[a,l,n]},r.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return r.d(t,{a:t}),t},a=Object.getPrototypeOf?e=>Object.getPrototypeOf(e):e=>e.__proto__,r.t=function(e,l){if(1&l&&(e=this(e)),8&l)return e;if("object"==typeof e&&e){if(4&l&&e.__esModule)return e;if(16&l&&"function"==typeof e.then)return e}var n=Object.create(null);r.r(n);var o={};t=t||[null,a({}),a([]),a(a)];for(var i=2&l&&e;"object"==typeof i&&!~t.indexOf(i);i=a(i))Object.getOwnPropertyNames(i).forEach((t=>o[t]=()=>e[t]));return o.default=()=>e,r.d(n,o),n},r.d=(e,t)=>{for(var a in t)r.o(t,a)&&!r.o(e,a)&&Object.defineProperty(e,a,{enumerable:!0,get:t[a]})},r.g=function(){if("object"==typeof globalThis)return globalThis;try{return this||new Function("return this")()}catch(e){if("object"==typeof window)return window}}(),r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),r.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},r.nmd=e=>(e.paths=[],e.children||(e.children=[]),e),r.j=144,(()=>{var e={144:0};r.O.j=t=>0===e[t];var t=(t,a)=>{var l,n,[o,i,u]=a,c=0;if(o.some((t=>0!==e[t]))){for(l in i)r.o(i,l)&&(r.m[l]=i[l]);if(u)var d=u(r)}for(t&&t(a);c<o.length;c++)n=o[c],r.o(e,n)&&e[n]&&e[n][0](),e[n]=0;return r.O(d)},a=self.webpackChunkone_sec_browser=self.webpackChunkone_sec_browser||[];a.forEach(t.bind(null,0)),a.push=t.bind(null,a.push.bind(a))})();var o=r.O(void 0,[121],(()=>r(9681)));o=r.O(o)})();