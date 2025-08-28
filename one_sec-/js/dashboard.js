(()=>{"use strict";var e,t,n,a={222:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{t:e}=(0,r.useTranslation)("customize.interventionSettings"),{open:t,modalProps:n}=(0,i.useModalOpen)();return l.default.createElement(l.default.Fragment,null,l.default.createElement(o.PageSection,{label:e("label"),footer:e("footer"),paddingTop:50},l.default.createElement(u.default,{showFeatureComparison:t})),l.default.createElement(c.default,{origin:"alternateInterventionTypes",...n}))};const l=a(n(6540)),r=n(2117),o=n(2034),i=n(2034),u=a(n(8212)),c=a(n(2538))},301:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{value:e,loading:t,save:n}=(0,d.useBlockSessions)(),{id:a}=(0,c.useParams)(),l=(0,m.useConfirm)(),{t:r}=(0,p.useTranslation)("block.editModal"),o=(0,u.useMemo)((()=>e?.find((e=>e.id===a))),[e,a]),i=(0,u.useMemo)((()=>o?{name:o.name,icon:o.icon,blockedHosts:o.blockedHosts,allowLeavingEarly:o.allowLeavingEarly,duration:o.duration,recurring:!1}:null),[o,a]),g=(0,u.useCallback)((async()=>{e&&await n(e.filter((e=>e.id!==a)))}),[e,n,a]),b=(0,u.useCallback)((e=>(0,m.isBlockSessionRelaxed)(o,{...e,endAt:e.duration?(0,f.default)().add(e.duration,"seconds").unix():void 0})),[o]),v=(0,u.useCallback)((async e=>!o.active||o.duration===e.duration||await l(r("restartAlert.title"),r("restartAlert.message"),r("restartAlert.restart"))),[o,l,r]),y=(0,u.useCallback)((async t=>{if(!e)return;const l=e.filter((e=>e.id!==a)),r=e.find((e=>e.id===a)),o={name:t.name,icon:t.icon,blockedHosts:t.blockedHosts,allowLeavingEarly:t.allowLeavingEarly};r?.duration===t.duration&&r.active?await n([...l,{...o,id:a,startAt:r.startAt,endAt:r.endAt,duration:r.duration,active:r.active}]):await n([...r.active?l:e,{...o,id:(0,s.v4)(),startAt:(0,f.default)().unix(),endAt:t.duration?(0,f.default)().add(t.duration,"seconds").unix():void 0,duration:t.duration,active:!0}])}),[e,n,a,l,r]),E=(0,u.useMemo)((()=>o&&!o.allowLeavingEarly&&o.active),[o]);if(!o)return t?null:u.default.createElement(c.Navigate,{to:"/block",replace:!0});return u.default.createElement(h.default,{onRemove:g,onConfirmSave:v,isRelaxed:b,onSave:y,canSubmit:!t,...i,isActive:o.active,isInStrictMode:E})};const u=o(n(6540)),c=n(2648),s=n(182),d=n(6743),f=i(n(4353)),m=n(600),p=n(2117),h=i(n(9455))},341:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){return u.default.createElement(m.ThemeProvider,null,u.default.createElement(m.AlertProvider,null,u.default.createElement(d.RouterProvider,{router:P})))};const u=o(n(6540)),c=n(7437),s=i(n(1479)),d=n(2648),f=n(2389),m=n(2034),p=i(n(6026)),h=i(n(676)),g=i(n(7398)),b=i(n(1907)),v=i(n(940)),y=i(n(1834)),E=i(n(8880)),_=i(n(3870)),x=i(n(301)),w=s.default.div`
	display: flex;
	flex-direction: column;

	position: fixed;
	width: ${e=>e.theme.sizes.sidebarWidth};
	height: 100vh;
	padding: ${e=>e.theme.spaces.standard+" "+e.theme.spaces.minimal};
	box-sizing: border-box;

	background-color: ${e=>e.theme.colors.background.main};
	border-right: ${e=>e.theme.hairlineBorder};
	z-index: 99;

	@media (max-width: 980px) {
		width: 85px;

		img {
			margin-left: -3px !important;
		}

		h1 {
			display: none !important;
		}

		// Layout help button differently
		> :last-child {
			width: calc(85px - 2 * ${e=>e.theme.spaces.standard});

			div:first-child {
				display: block;
			}

			span {
				display: none;
			}
		}
	}
`,O=s.default.div`
	position: relative;
	left: ${e=>e.theme.sizes.sidebarWidth};

	width: calc(100vw - ${e=>e.theme.sizes.sidebarWidth});
	height: 100vh;
	padding: ${e=>e.theme.spaces.maximal+" "+e.theme.spaces.double};
	box-sizing: border-box;

	overflow-y: scroll;

	@media (max-width: 980px) {
		left: 85px;
		width: calc(100vw - 85px);
	}
`,S=s.default.div`
	padding-top: ${e=>e.theme.spaces.standard};
`,k=(0,s.default)(m.Button.Tertiary)`
	margin-top: auto;
	align-self: flex-start;
	// Equal the horizontal padding to the vertical padding
	margin-left: ${e=>`calc(${e.theme.spaces.standard} - ${e.theme.spaces.minimal})`};
	box-sizing: border-box;
	height: calc(85px - 2 * ${e=>e.theme.spaces.standard});
	border-radius: calc(85px / 2 - ${e=>e.theme.spaces.standard});
	border: ${e=>e.theme.transparentHairlineBorder};
	color: ${e=>e.theme.colors.text.tertiary};

	display: flex;
	align-items: center;
	justify-content: center;

	div:first-child {
		display: none;
	}
`,M=[{path:"/overview",id:"overview",Component:d.Outlet,children:[{path:"/overview/:host",id:"website-detail",Component:g.default},{path:"",id:"main",Component:p.default}]},{path:"/customize",id:"customize",Component:h.default},{path:"/block",id:"block",Component:y.default,children:[{path:"/block/new",id:"new-block",Component:E.default},{path:"/block/schedule/:id",id:"edit-block-schedule",Component:_.default},{path:"/block/session/:id",id:"edit-block-session",Component:x.default}]},{path:"/account",id:"account",Component:b.default},{path:"/",element:u.default.createElement(d.Navigate,{to:"/overview",replace:!0})},{path:"*",element:u.default.createElement(d.Navigate,{to:"/overview",replace:!0})}],C={overview:"OneSec",customize:"Settings",block:"Block",account:"Account",suggestions:"Suggestions"},P=(0,d.createHashRouter)([{path:"",Component:function(){const{t:e}=(0,f.useTranslation)(),t=(0,c.useTheme)(),n=(0,d.useLocation)(),{open:a,modalProps:l}=(0,m.useModalOpen)(),r=(0,u.useMemo)((()=>n.pathname.startsWith("/block")?"/block":n.pathname),[n.pathname]);return u.default.createElement(u.default.Fragment,null,u.default.createElement(w,null,u.default.createElement(m.PlainLink,{to:"/"},u.default.createElement(m.Logotype,null)),u.default.createElement(m.Separator,null),u.default.createElement(S,null,M.slice(0,4).map((t=>u.default.createElement(m.PlainLink,{to:t.path,key:t.id},(({isActive:n})=>u.default.createElement(m.Cell,{title:e(`${t.id}.title`),leftIcon:C[t.id??"overview"],focus:n?"selected":"blurred",selectable:!0,children:"block"===t.id&&u.default.createElement(m.Tag,null,e("common.new"))})))))),u.default.createElement(k,{onClick:a},u.default.createElement(m.Icon,{name:"Question",size:22,color:t.colors.text.tertiary}),u.default.createElement("span",null,e("help.title")))),u.default.createElement(O,{key:r},u.default.createElement(d.Outlet,null)),u.default.createElement(v.default,{...l}))},children:M}])},600:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.ToggleButton=t.ScheduleDescription=t.ScheduleHeader=t.InputWrapper=t.FieldHint=t.FieldHintWrapper=t.Field=t.Form=t.ModalFooter=void 0,t.useConfirm=function(){const{showAlert:e}=(0,r.useAlert)(),{t}=(0,u.useTranslation)("common");return(0,i.useCallback)(((n,a,l)=>new Promise((o=>{e({title:n,message:a,actions:[{...(0,r.dismissAction)(t("cancel")),onClick:()=>o(!1)},{label:l||t("confirm"),onClick:()=>o(!0)}]})}))),[e])},t.isBlockedHostsRelaxed=c,t.isBlockSessionRelaxed=function(e,t){if(c(e.blockedHosts,t.blockedHosts))return!0;if(e.duration!==t.duration){if(null===e.duration)return!0;if(null!==t.duration&&t.endAt<e.endAt)return!0}return!1},t.isBlockScheduleRelaxed=function(e,t){if(c(e.blockedHosts,t.blockedHosts))return!0;const n=Array.from({length:7},(()=>[]));if(t.schedule.forEach((e=>{n[e.day].push(e)})),!e.schedule.every((e=>n[e.day].some((t=>t.startHour<=e.startHour&&t.endHour>=e.endHour)))))return!0;return!1};const l=a(n(1479)),r=n(2034),o=n(7437),i=n(6540),u=n(2117);function c(e,t){return!e.every((e=>t.includes(e)))}t.ModalFooter=l.default.div`
	position: sticky;
	bottom: -30px;
	margin: -30px;
	border-top: ${e=>e.theme.hairlineBorder};
	display: flex;
	flex-direction: row;
	justify-content: flex-end;
	align-items: center;
	gap: ${e=>e.theme.spaces.minimal};
	background-color: ${e=>e.theme.colors.background.main};
	margin-top: 30px;
	padding: 25px 30px;
`,t.Form=l.default.div`
	display: flex;
	flex-direction: column;
	gap: ${e=>e.theme.spaces.standard};
	margin-top: 30px;
`,t.Field=l.default.div`
	display: flex;
	flex-direction: column;
	gap: 8px;
`,t.FieldHintWrapper=l.default.div`
	margin-top: -8px;
	box-sizing: border-box;
	overflow: hidden;
	transition: max-height 0.2s;

	> * {
		margin-top: 6px;
	}
`,t.FieldHint=(0,l.default)(r.Paragraph.Small)`
	color: ${e=>e.theme.colors.text.tertiary};
`,t.InputWrapper=l.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	padding: 12.75px 15px;
	background-color: ${e=>e.theme.colors.background.card};
	border-radius: 5px;
	gap: ${e=>e.theme.spaces.minimal};
`,t.ScheduleHeader=l.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: ${e=>e.theme.spaces.minimal};
	flex-grow: 1;
	min-width: 0;
`,t.ScheduleDescription=(0,l.default)(r.Paragraph.Small)`
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
	flex-grow: 1;
	text-decoration: ${e=>e.valid?"none":"underline"};
	text-decoration-color: ${e=>e.theme.colors.text.tint.red};
	text-underline-offset: 0.25rem;
	text-decoration-thickness: 2px;
`,t.ToggleButton=(0,l.default)(r.Button.Secondary)`
	flex-shrink: 0;
	padding: 4px 8px;
	position: relative;
	z-index: 0;

	${e=>e.active&&o.css`
			border-radius: ${e.theme.sizes.cardRadius};
			outline: 2px solid ${e.theme.colors.tint.purple};
			color: ${e.theme.colors.text.highlight};
			opacity: 1 !important;

			&:before {
				content: '';
				position: absolute;
				top: 0;
				left: 0;
				width: 100%;
				height: 100%;
				background-color: ${e.theme.colors.tint.purple};
				opacity: 0.25;
				border-radius: ${e.theme.sizes.cardRadius};
				z-index: -1;
			}
		`}
`},625:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t});Object.defineProperty(t,"__esModule",{value:!0}),t.InterventionSettingsModal=function(e){const{t}=(0,u.useTranslation)("overview.websiteDetail.interventionSettings.modal"),{t:n}=(0,u.useTranslation)("overview.websiteDetail"),{t:a}=(0,u.useTranslation)("common"),[l,r]=(0,i.useState)(null),o=(0,d.localizedDurationOptions)(),{value:p}=(0,s.useInterventionSettings)(),h=p?.duration,g=o.find((({value:e})=>e===h))?.label,b=[{value:null,label:`${n("appSpecificDurationField.default")} (${g})`}].concat(o),[v,y]=(0,i.useState)(!1),E=(0,i.useCallback)((()=>{r(e.settings?.appSpecificDuration??null),y(e.settings?.interventionDisabled??!1)}),[e.settings,r,y]);(0,i.useEffect)(E,[e.website,e.settings]);return i.default.createElement(c.Modal,{title:t("title"),open:e.open,onClose:()=>{e.onClose()}},i.default.createElement(f.ModalContent,null,i.default.createElement(f.Field,null,i.default.createElement(c.Label.Small,null,n("appSpecificDurationField.label")),i.default.createElement(c.Select,{value:b.find((({value:e})=>e===l)),onChange:e=>r(e.value),options:b,isSearchable:!1,blurInputOnSelect:!0,maxMenuHeight:150})),i.default.createElement(f.Field,null,i.default.createElement(c.Label.Small,null,t("interventionEnabledField.label")),i.default.createElement(m.InputWrapper,{style:{justifyContent:"space-between"}},i.default.createElement(c.Paragraph.Small,null,t("interventionEnabledField.title")),i.default.createElement(c.Switch,{checked:!v,onChange:e=>y(!e)})),i.default.createElement(f.Explanation,null,t("interventionEnabledField.explanation",{subject:e.website.name})))),i.default.createElement(f.ModalFooter,null,i.default.createElement(f.ModalSaveButton,{onClick:()=>{e.onChange({appSpecificDuration:l,interventionDisabled:v}),e.onClose()}},a("save"))))};const i=o(n(6540)),u=n(2117),c=n(2034),s=n(9839),d=n(434),f=n(6440),m=n(600)},664:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{t:e}=(0,s.useTranslation)("account.signIn"),t=(0,m.useTheme)(),{login:n}=(0,d.useAuth)(),[a,l]=(0,u.useState)(!1),[r,o]=(0,u.useState)(),[i,c]=(0,u.useState)(""),[w,O]=(0,u.useState)(""),S=(0,u.useCallback)((async()=>{l(!0);try{await n(i,w)}catch(e){o(e)}finally{l(!1)}}),[i,w,l,n]);return u.default.createElement(u.default.Fragment,null,u.default.createElement(h,null,u.default.createElement(g,null,u.default.createElement(f.Heading.Large,null,e("title")),u.default.createElement(f.Paragraph.Regular,{style:{whiteSpace:"pre-line"}},u.default.createElement(p.Trans,{i18nKey:"account.signIn.subtitle",components:[u.default.createElement(f.Anchor,{target:"_blank"})]}))),u.default.createElement("img",{src:"/images/super-bear.png",width:200})),u.default.createElement(b,null,u.default.createElement(v,null,u.default.createElement(f.Label.Small,null,e("emailField.label")),u.default.createElement(f.Input,{type:"email",value:i,onChange:e=>c(e.target.value)})),u.default.createElement(v,null,u.default.createElement(f.Label.Small,null,e("passwordField.label")),u.default.createElement(f.Input,{type:"password",value:w,onChange:e=>O(e.target.value)})),u.default.createElement(E,null,r&&u.default.createElement(y,null,r.message),u.default.createElement("div",{style:{flexGrow:1}}),a&&u.default.createElement(f.Icon,{name:"Spinner",color:t.colors.text.tint.purple}),u.default.createElement(_,{onClick:S},e("submit")))),u.default.createElement(x,{style:{marginTop:t.spaces.double}},u.default.createElement(p.Trans,{i18nKey:"account.signIn.footer",components:[u.default.createElement(f.Anchor,{href:"https://web.one-sec.app/",target:"_blank"})]})))};const u=o(n(6540)),c=i(n(1479)),s=n(2117),d=n(3003),f=n(2034),m=n(7437),p=n(2389),h=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	gap: ${e=>e.theme.spaces.double};
	margin-top: ${e=>e.theme.spaces.double};
`,g=c.default.div`
	display: flex;
	flex-direction: column;
	gap: ${e=>e.theme.spaces.standard};
`,b=(0,c.default)(f.Card)`
	display: flex;
	flex-direction: column;
	gap: ${e=>e.theme.spaces.standard};
	margin-top: ${e=>e.theme.spaces.standard};
`,v=c.default.div`
	display: flex;
	flex-direction: column;
	gap: 8px;
`,y=(0,c.default)(f.Paragraph.Small)`
	color: ${e=>e.theme.colors.text.tint.red};
`,E=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
`,_=(0,c.default)(f.Button.Secondary)`
	align-self: flex-end;
	color: ${e=>e.theme.colors.text.tint.purple};
	padding: ${e=>e.theme.spaces.minimal};
`,x=(0,c.default)(f.Paragraph.Small)`
	max-width: 500px;
	color: ${e=>e.theme.colors.text.tertiary};
`},676:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{t:e}=(0,r.useTranslation)("customize");return l.default.createElement(l.default.Fragment,null,l.default.createElement(o.PageContainer,null,l.default.createElement(o.Heading.Huge,null,e("title")),l.default.createElement(o.Paragraph.Regular,null,e("description")),l.default.createElement(i.default,null),l.default.createElement(u.default,null),l.default.createElement(c.default,null)))};const l=a(n(6540)),r=n(2117),o=n(2034),i=a(n(222)),u=a(n(4210)),c=a(n(8065))},940:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const{t}=(0,s.useTranslation)("help");return u.default.createElement(c.Modal,{...e,title:t("title")},u.default.createElement(h,null,t("description")),u.default.createElement(y,{type:"help"}),u.default.createElement(y,{type:"feedback"}))};const u=o(n(6540)),c=n(2034),s=n(2117),d=i(n(1479)),f=n(3003),m=n(7437),p=n(3082),h=(0,d.default)(c.Paragraph.Small)`
	white-space: pre-line;
	margin-bottom: ${e=>e.theme.spaces.double};
`,g=(0,d.default)(c.Card)`
	margin-top: ${e=>e.theme.spaces.standard};
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: ${e=>e.theme.spaces.standard};
	height: 120px;

	cursor: pointer;
	outline: 0px solid ${e=>e.theme.colors.tint.purple};
	transition: 0.1s linear outline;

	&:hover {
		outline: 2px solid ${e=>e.theme.colors.tint.purple};
	}
`,b=d.default.div`
	display: flex;
	flex-direction: column;
	gap: 5px;
	flex-grow: 1;
`,v=(0,d.default)(c.Paragraph.Regular)`
	font-weight: 500;
	color: ${e=>e.theme.colors.text.primary};
`;function y(e){const{t}=(0,s.useTranslation)(`help.${e.type}`),n=(0,m.useTheme)(),a=(0,f.useDarkMode)(),l=(0,u.useCallback)((()=>{"help"===e.type?p.OpenExternalLinkMessage.send("https://tutorials.one-sec.app"):p.OpenExternalLinkMessage.send("https://feedback.one-sec.app")}),[e.type]);return u.default.createElement(g,{onClick:l},u.default.createElement("img",{src:`/images/${e.type}-${a?"dark":"light"}.png`,width:100,style:{flexShrink:0}}),u.default.createElement(b,null,u.default.createElement(v,null,t("title")),u.default.createElement(c.Paragraph.Small,null,t("description"))),u.default.createElement("div",{style:{flexShrink:0}},u.default.createElement(c.Icon,{name:"ChevronRight",size:20,color:n.colors.text.tertiary})))}},1004:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.SchedulePickerAction=t.Day=void 0,t.pointEquals=function(e,t){return e.x===t.x&&e.y===t.y},t.mergeBlocks=function(e){const t=Array.from({length:7},(()=>[]));return e.forEach((e=>{t[e.day].push(e)})),t.flatMap((e=>{const t=[],n=e.sort(((e,t)=>e.startHour-t.startHour));for(const e of n){if(0===t.length){t.push(e);continue}const n=t[t.length-1];e.startHour<=n.endHour?n.endHour=Math.max(e.endHour,n.endHour):t.push(e)}return t}))},t.formatTime=c,t.formatDay=s,t.useFormatBlocks=function(){const{t:e}=(0,o.useTranslation)("format","schedule-picker"),t=function(){const{t:e}=(0,o.useTranslation)("format","schedule-picker");return t=>{if(0===t.length)return"";const n=t[0],a=t[t.length-1];return t.length===a-n+1&&t.length>1?n===i.MONDAY&&a===i.SUNDAY?e("everyDay"):n===i.MONDAY&&a===i.FRIDAY?e("everyWeekday"):n===i.SATURDAY&&a===i.SUNDAY?e("everyWeekend"):`${s(n)} ${e("toInclusive")} ${s(a)}`:t.map((e=>s(e))).join(", ")}}();return n=>{if(0===n.length)return e("never");const a=n.sort(((e,t)=>e.startHour-t.startHour)).sort(((e,t)=>e.day-t.day)).reduce(((e,t)=>{const n=e.findIndex((e=>e[0].startHour==t.startHour&&e[0].endHour==t.endHour));return-1===n?e.push([t]):e[n].push(t),e}),[]).map((e=>({days:e.map((e=>e.day)),startHour:e[0].startHour,endHour:e[0].endHour}))).reduce(((e,t)=>{const n=e.findIndex((({days:e})=>e.length===t.days.length&&e.every(((e,n)=>t.days[n]===e)))),a={startHour:t.startHour,endHour:t.endHour};return-1===n?e.push({days:t.days,timeRanges:[a]}):e[n].timeRanges.push(a),e}),[]);return 1===a.length&&7===a[0].days.length&&0===a[0].timeRanges[0].startHour&&24===a[0].timeRanges[0].endHour?e("always"):a.map((({days:n,timeRanges:a})=>{const l=a.map((({startHour:t,endHour:n})=>0===t&&24===n?e("allDay"):`${c(t)} - ${c(n)}`)).join(" & ");return`${t(n)}, ${l}`})).join("; ")}},t.scheduleIsAlways=function(e){if(7!==e.length)return!1;return e.every((e=>0===e.startHour&&24===e.endHour))};const l=a(n(4353)),r=a(n(5750)),o=n(2117);var i,u;function c(e){return(0,l.default)().startOf("day").add(e,"hours").format("LT")}function s(e){return(0,l.default)().day(e+1).format("dddd")}l.default.extend(r.default),function(e){e[e.MONDAY=0]="MONDAY",e[e.TUESDAY=1]="TUESDAY",e[e.WEDNESDAY=2]="WEDNESDAY",e[e.THURSDAY=3]="THURSDAY",e[e.FRIDAY=4]="FRIDAY",e[e.SATURDAY=5]="SATURDAY",e[e.SUNDAY=6]="SUNDAY"}(i||(t.Day=i={})),function(e){e[e.CREATE=0]="CREATE",e[e.MOVE=1]="MOVE",e[e.RESIZE_LEFT=2]="RESIZE_LEFT",e[e.RESIZE_RIGHT=3]="RESIZE_RIGHT"}(u||(t.SchedulePickerAction=u={}))},1134:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.StatRow=void 0,t.default=g,t.StatsCard=function(e){const{type:n,stats:a,...l}=e,r={...a,timeSaved:a.timeSaved??3*a.prevented*60};return u.default.createElement(b,null,u.default.createElement(_,{type:n,...l}),u.default.createElement(t.StatRow,null,Object.keys(r).map((e=>u.default.createElement(g,{key:e,type:e,value:r[e]})))))},t.BarChart=j,t.ChartCard=function(e){const{t}=(0,f.useTranslation)("overview.stats"),n=(0,s.useTheme)(),a=e.data.length?e.data[0].value:0,l=e.data.length?e.data[e.data.length-1].value:0,r=Math.max(a,l),o=t(l<=a?"trendDown":"trendUp"),i=0===a?0:l<=a?1-l/a:l/a-1,c=Math.round(100*i).toString(),p=(0,u.useMemo)((()=>e.data.map((({date:e,value:t})=>({label:e.format("MMMM YYYY"),date:e,value:t})))),[e.data]);p.length>0&&p[p.length-1].date.isSame((0,d.default)(),"month")&&(p[p.length-1].label=t("now"));return u.default.createElement(x,null,u.default.createElement(w,null,u.default.createElement(_,{type:e.type,subject:e.subject,trend:o,change:c}),u.default.createElement(j,{unitKey:"attemptsPerWeek",label:p.length?p[p.length-1].label:"",value:l,total:r,statsType:e.type}),u.default.createElement(j,{unitKey:"attemptsPerWeek",label:p.length?p[0].label:"",value:a,total:r,statsType:e.type})),u.default.createElement(w,{style:{backgroundColor:n.colors.background.overlay,borderRadius:"5px"}},u.default.createElement(m.LineChart,{data:p,formatY:e=>`${e}×`})))};const u=o(n(6540)),c=i(n(1479)),s=n(7437),d=i(n(4353)),f=n(2117),m=n(2034),p=n(3003),h=c.default.div`
	display: flex;
	flex-direction: column;
	gap: 5px;
	flex-grow: ${e=>e.grows?1:"unset"};
`;function g(e){const{t}=(0,f.useTranslation)("overview.stats"),n="timeSaved"===e.type,a=n?m.Round.FitLine:m.Round.Regular;return u.default.createElement(h,{grows:n},u.default.createElement(a,{baseSize:"Regular"},function(e,t){const n=(0,p.useFormatDuration)();switch(t){case"prevented":return`${e}×`;case"timeSaved":return n(e)}}(e.value,e.type)),u.default.createElement(m.Label.Small,null,t(e.type)))}t.StatRow=c.default.div`
	display: flex;
	flex-direction: row;
	gap: ${e=>e.theme.spaces.standard};
`;const b=(0,c.default)(m.Card)`
	gap: 15px;
`,v={openAttempts:"purple",last24Hours:"blue",annualizedPrediction:"yellow",preventedAttempts:"red"},y={openAttempts:"Click",last24Hours:"Clock",annualizedPrediction:"Calendar",preventedAttempts:"Hand"},E=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: ${e=>e.theme.spaces.minimal};

	* {
		color: ${e=>e.theme.colors.text.tint[v[e.type]]} !important;
	}
`;function _(e){const{t}=(0,f.useTranslation)("overview.stats"),{type:n,...a}=e;return u.default.createElement(u.default.Fragment,null,u.default.createElement(E,{type:n},u.default.createElement(m.Icon,{name:y[n],size:20}),u.default.createElement(m.Heading.Regular,null,t(`${n}.title`))),u.default.createElement(m.Paragraph.Small,{style:{flexGrow:1}},t(`${n}.explanation`,a)))}const x=(0,c.default)(m.Card)`
	flex-direction: row;
	flex-basis: 100% !important;
	gap: ${e=>e.theme.spaces.standard};
`,w=c.default.div`
	display: flex;
	flex-direction: column;
	box-sizing: border-box;
	flex-basis: calc((100% - ${e=>e.theme.spaces.standard}) / 2);
	gap: 15px;
`,O=c.default.div`
	display: flex;
	flex-direction: column;
	gap: 8px;
`,S=c.default.div`
	display: flex;
	flex-direction: row;
	gap: 6px;
	align-items: baseline;
`,k=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 6px;
	position: relative;
	width: 100%;
	overflow: hidden;
`,M=15,C=c.default.div`
	box-sizing: border-box;
	animation: ${e=>{return t=e.fraction,s.keyframes`
	0% {
		width: 0;
	}	

	100% {
		width: ${100*t}%;
	}
`;var t}} 0.4s ease-out;
	animation-fill-mode: forwards;
	overflow: hidden;
	border-radius: 5px;
	background-color: ${e=>e.theme.colors.tint[v[e.statsType]]};

	// Small paragraph line height + vertical padding
	height: calc(${M}px * 1.5 + 2 * 6px);
`,P=(0,c.default)(m.Paragraph.Small)`
	position: ${e=>e.offsetText?"static":"absolute"};
	left: ${e=>e.theme.spaces.minimal};
	color: white !important;
	white-space: nowrap;
	font-size: ${M}px;
`;function j(e){const{t}=(0,f.useTranslation)("overview.stats"),n=(0,s.useTheme)(),a=1===e.value?"singular":"plural",l=(0,u.useRef)(null),[r,o]=(0,u.useState)(0);(0,u.useLayoutEffect)((()=>o(l.current?.offsetWidth??0)),[]);const i=2*parseInt(n.spaces.minimal),c=(0,u.useMemo)((()=>Math.max(Math.min(e.value/e.total,1),0)),[e.value,e.total]),d=(0,u.useMemo)((()=>Math.max(c*r,i)),[c,r]),p=(0,u.useMemo)((()=>(0,m.getTextWidth)(e.label,M)),[e.label]),h=(0,u.useMemo)((()=>{const e=p+i;return e>d&&e<=r-d}),[p,r,d]);return u.default.createElement(O,null,u.default.createElement(S,null,u.default.createElement(m.Round.Small,null,e.value),u.default.createElement(m.Label.Small,null,t(`${e.unitKey}.${a}`))),u.default.createElement(k,{ref:l},u.default.createElement(C,{fraction:c,statsType:e.statsType}),u.default.createElement(P,{offsetText:h},e.label)))}},1184:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const{t}=(0,d.useTranslation)("common"),{t:n}=(0,d.useTranslation)("account.overview"),a=(0,s.useTheme)(),{logout:l}=(0,p.useAuth)(),r=(0,p.useProEntitlement)(),o=(0,u.useCallback)((()=>{h.OpenExternalLinkMessage.send(e.profileUrl??"https://web.one-sec.app/user/profile")}),[e.profileUrl]),i=(0,u.useCallback)((()=>{h.OpenExternalLinkMessage.send(e.billingUrl??"https://web.one-sec.app/billing")}),[e.billingUrl]);return u.default.createElement(g,null,e.user.profile_photo_url&&u.default.createElement(m.default,{src:e.user.profile_photo_url}),u.default.createElement(b,null,u.default.createElement(v,null,u.default.createElement(f.Heading.Large,null,e.user.name),r&&u.default.createElement(f.Tag,{color:"yellow",large:!0},t("pro"))),u.default.createElement(f.Paragraph.Regular,null,e.user.email)),u.default.createElement(f.Popover.Wrapper,null,u.default.createElement(f.Button.Tertiary,{style:{padding:"10px"}},u.default.createElement(f.Icon,{name:"Ellipsis"})),u.default.createElement(f.Popover.Contents,null,u.default.createElement(f.Popover.ActionCell,{onClick:o},u.default.createElement(f.Icon,{name:"Edit",size:20}),u.default.createElement(f.Paragraph.Regular,null,n("manage"))),u.default.createElement(f.Popover.ActionCell,{onClick:i},u.default.createElement(f.Icon,{name:"Wallet",size:20}),u.default.createElement(f.Paragraph.Regular,null,n("billing"))),u.default.createElement(f.Popover.ActionCell,{onClick:l},u.default.createElement(f.Icon,{name:"SignOut",size:20,color:a.colors.text.tint.red}),u.default.createElement(f.Paragraph.Regular,{style:{color:a.colors.text.tint.red}},n("signOut"))))))};const u=o(n(6540)),c=i(n(1479)),s=n(7437),d=n(2117),f=n(2034),m=i(n(5081)),p=n(3003),h=n(3082),g=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 30px;
	margin-top: ${e=>e.theme.spaces.standard};
`,b=c.default.div`
	display: flex;
	flex-direction: column;
	gap: 8px;
	flex-grow: 1;
`,v=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: ${e=>e.theme.spaces.minimal};
`},1278:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.articles=void 0,t.default=function(){const{t:e}=(0,r.useTranslation)("suggestions");return l.default.createElement(l.default.Fragment,null,l.default.createElement(o.PageContainer,null,l.default.createElement(o.Heading.Huge,{style:{marginBottom:"20px"}},e("title")),t.articles.map(((e,t)=>l.default.createElement(i.default,{key:t,...e})))))};const l=a(n(6540)),r=n(2117),o=n(2034),i=a(n(4418));t.articles=[{author:"Frederik Riedel",title:"What can one sec do for you?",description:"one sec is developed with the help of psychologists and user experience experts."},{author:"Donatus Wolf",title:"Boredom is good. Don’t kill it with apps.",description:"When you’re bored your brain wants to be busy. But nothing is happening."},{author:"Johannes Millan",title:"How Silicon Valley corps trick our brain.",description:"one sec helps you to lower your screen-time effectively using breathing interventions."},{author:"Erik van der Plas",title:"The five boxing wizards jump quickly.",description:"Lorem ipsum dolor sit amet, consectetur adipiscing elit."}]},1424:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.useTabSettings=d,t.default=function(){const{t:e}=(0,o.useTranslation)("customize.tabSettings"),{value:t,setValue:n,save:a,loading:r}=d();return(0,i.useAutosave)(a,r),l.default.createElement(s,null,l.default.createElement(u.Paragraph.Regular,null,e("closeOnLeaveField.label")),!r&&l.default.createElement(u.Switch,{checked:!!t?.closeOnLeave,onChange:e=>n({...t,closeOnLeave:e})}))};const l=a(n(6540)),r=a(n(1479)),o=n(2117),i=n(3003),u=n(2034),c=n(5333),s=r.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	height: 48px;

	> :nth-child(2) {
		text-align: right;
	}
`;function d(){return(0,i.useLocalStorage)(c.TAB_SETTINGS_KEY,c.TAB_SETTINGS_DEFAULTS)}},1907:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{t:e}=(0,o.useTranslation)("account"),{isAuthenticated:t,loading:n}=(0,i.useAuth)();return l.default.createElement(l.default.Fragment,null,l.default.createElement(u.PageContainer,null,l.default.createElement(u.Heading.Huge,null,e("title")),n?l.default.createElement(d,null,l.default.createElement(u.Icon,{name:"Spinner",size:30})):t?l.default.createElement(c.default,null):l.default.createElement(s.default,null)))};const l=a(n(6540)),r=a(n(1479)),o=n(2117),i=n(3003),u=n(2034),c=a(n(4615)),s=a(n(664)),d=r.default.div`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-basis: 100% !important;
	min-height: 200px;
`},2330:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{t:e}=(0,d.useTranslation)("overview.websites"),{value:t,setValue:n,save:a,loading:l}=(0,f.useConfiguredWebsites)();(0,f.useAutosave)(a,l);const[r,o]=(0,u.useState)(!1),i=(t??[]).map((e=>e.host)),c=x.filter((({host:e})=>!i.includes(e))).slice(0,2),s=(0,u.useCallback)((e=>n([e,...t])),[n,t]);return u.default.createElement(u.default.Fragment,null,u.default.createElement(m.Heading.Large,{inset:!0,style:{paddingTop:"50px"}},e("title")),u.default.createElement(h.WebsiteSearchBar,{onResultsVisible:o,excludeHosts:i,onAdd:s}),u.default.createElement(m.TwoGrid,{style:{opacity:r?.5:1,transition:"0.2s linear opacity",pointerEvents:r?"none":"unset"}},l?u.default.createElement(y,{style:{flexBasis:"100%"}},u.default.createElement(m.Icon,{name:"Spinner",size:30})):t.length>0?t.map((e=>u.default.createElement(_,{...e,key:e.host,beforeNavigate:a}))):u.default.createElement(y,{style:{flexBasis:"100%"}},u.default.createElement(m.Paragraph.Regular,{style:{opacity:.5}},e("empty"))),l?null:u.default.createElement(w,null,c.map((e=>u.default.createElement(h.Option,{key:e.host,selectable:!0,onClick:()=>{const{keywords:t,...n}=e;s(n)}},u.default.createElement(m.FavIcon,{host:e.host}),u.default.createElement(m.Paragraph.Regular,{style:{flexGrow:1}},u.default.createElement(h.OptionTitle,null,e.name)),u.default.createElement(m.Icon,{name:"Add",color:"white",size:28})))))))};const u=o(n(6540)),c=i(n(1479)),s=n(2648),d=n(2117),f=n(3003),m=n(2034),p=i(n(1134)),h=n(6138),g=(0,c.default)(m.Card)`
	gap: ${e=>e.theme.spaces.standard};
	cursor: pointer;
	width: ${({theme:e})=>parseInt(e.sizes.pageWidth)/2-parseInt(e.spaces.minimal)}px;
`,b=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 15px;
`,v=(0,c.default)(m.Heading.Regular)`
	white-space: nowrap;
	text-overflow: ellipsis;
	overflow: hidden;
	margin-right: -7px;
`,y=c.default.div`
	height: 52.2px;
	display: flex;
	align-items: center;
	justify-content: center;
`,E=c.default.div`
	flex-grow: 1;
	display: flex;
	flex-direction: row;
	justify-content: flex-end;
`;function _(e){const t=(0,s.useNavigate)(),{t:n}=(0,d.useTranslation)("overview.websiteDetail"),{summary:a,loading:l}=(0,f.useSummarizedOpenAttempts)(e.host),{value:r}=(0,f.useWebsiteSettings)(e.host),o=!!r&&r.interventionDisabled;return u.default.createElement(g,{onClick:async()=>{await e.beforeNavigate(),t(`/overview/${encodeURIComponent(e.host)}`)}},u.default.createElement(b,null,u.default.createElement(m.FavIcon,{host:e.host}),u.default.createElement(v,null,e.name),o&&u.default.createElement(m.Tag,{color:"yellow"},n("interventionDisabled")),u.default.createElement(E,null,u.default.createElement(m.Icon,{name:"ChevronRight",size:20}))),l?u.default.createElement(y,null,u.default.createElement(m.Icon,{name:"Spinner"})):u.default.createElement(p.default,{type:"timeSaved",value:Math.round(3*a.preventedAttemptsIndication*60)}))}const x=n(6105),w=(0,c.default)(m.Card)`
	padding: 0;
	overflow: hidden;
	min-height: 135px;
	justify-content: space-evenly;

	&:nth-child(2) {
		flex-grow: 1;
	}

	> div {
		flex-grow: 1;

		&:not(:last-child) {
			border-bottom: ${e=>e.theme.hairlineBorder};
		}
	}
`},2538:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.FeatureComparisonTable=k,t.default=function(e){const{t}=(0,f.useTranslation)("account.featureComparisonModal"),n=((0,s.useTheme)(),(0,d.useNavigate)()),a=(0,u.useCallback)((()=>{e.onClose(),n("/account")}),[e.onClose,n]);return u.default.createElement(m.Modal,{...e},u.default.createElement(p,null,u.default.createElement(h,null,u.default.createElement(g,null,t("title")),u.default.createElement(b,null,t("subtitle")),u.default.createElement(m.Card,{style:{paddingRight:"6px"}},u.default.createElement(k,null)))),u.default.createElement(M,null,u.default.createElement(m.Paragraph.Small,null,t("footer",{feature:e.origin?t(`features.${e.origin}.name`):t("anyFeature")})),u.default.createElement(m.Button.Primary,{style:{flexShrink:0},onClick:a},t("subscribe"))))};const u=o(n(6540)),c=i(n(1479)),s=n(7437),d=n(2648),f=n(2117),m=n(2034),p=c.default.div`
	margin-top: -40px;
`,h=c.default.div`
	display: flex;
	flex-direction: column;
	gap: ${e=>e.theme.spaces.standard};
`,g=(0,c.default)(m.Round.Regular)`
	color: ${e=>e.theme.colors.tint.purple};
	text-align: center;
`,b=(0,c.default)(m.Heading.Large)`
	text-align: center;
	margin-bottom: ${e=>e.theme.spaces.standard};
`,v=c.default.th`
	text-align: center;
	position: relative;
	height: 30px;
	width: 60px;
	padding: 12px;

	${e=>e.current&&s.css`
			background-color: ${e.theme.colors.background.main};
			border-top-left-radius: ${e.theme.sizes.cardRadius};
			border-top-right-radius: ${e.theme.sizes.cardRadius};
		`}
`,y=c.default.th`
	height: ${e=>e.theme.sizes.cardRadius};

	${e=>e.current&&s.css`
			background-color: ${e.theme.colors.background.main};
			border-bottom-left-radius: ${e.theme.sizes.cardRadius};
			border-bottom-right-radius: ${e.theme.sizes.cardRadius};
		`}
`,E=(0,c.default)(m.Heading.Regular)`
	position: absolute;
	top: 12px;
	left: 50%;
	transform: translateX(-50%);
	padding: 2px 10px;
	line-height: 30px;
	${e=>e.highlight&&s.css`
			color: white;
			background-color: ${e.theme.colors.tint.purple};
			border-radius: 18px;
		`}
`,_=(0,c.default)(m.Paragraph.Regular.withComponent("td"))`
	padding: 12px;
	padding-bottom: 0;

	${e=>e.center&&s.css`
			text-align: center;

			& > div {
				margin: 0 auto;
			}
		`}

	${e=>e.current&&s.css`
			background-color: ${e.theme.colors.background.main};
		`}
`,x=(0,c.default)(m.Paragraph.Small)`
	color: ${e=>e.theme.colors.text.tertiary};
`,w={breathingExercise:!0,unlimitedReInterventions:!1,domainScope:!1,alternateInterventionTypes:!1,recurringBlock:!1};function O(e){const t=(0,s.useTheme)();return u.default.createElement(m.Icon,{name:e.available?"CircleCheck":"CircleXmarkRegular",color:e.available?t.colors.text.tint.green:t.colors.text.tint.red,size:28})}function S(e){const{t}=(0,f.useTranslation)("account.featureComparisonModal.features"),n=w[e.feature];return u.default.createElement("tr",{style:{margin:0}},u.default.createElement(_,null,e.first&&u.default.createElement(m.Separator,{style:{marginBottom:"9px"}}),t(`${e.feature}.name`),u.default.createElement(x,null,t(`${e.feature}.description`)),u.default.createElement(m.Separator,{style:{marginTop:"12px"}})),u.default.createElement(_,{center:!0,current:!0},u.default.createElement(O,{available:n})),u.default.createElement(_,{center:!0},u.default.createElement(O,{available:!0})))}function k(){const{t:e}=(0,f.useTranslation)("account.featureComparisonModal");return u.default.createElement("table",{cellSpacing:0},u.default.createElement("thead",null,u.default.createElement("tr",null,u.default.createElement("th",null),u.default.createElement(v,{current:!0},u.default.createElement(E,null,e("free"))),u.default.createElement(v,null,u.default.createElement(E,{highlight:!0},e("pro"))))),u.default.createElement("tbody",null,u.default.createElement(S,{feature:"breathingExercise",first:!0}),u.default.createElement(S,{feature:"alternateInterventionTypes"}),u.default.createElement(S,{feature:"unlimitedReInterventions"}),u.default.createElement(S,{feature:"recurringBlock"}),u.default.createElement(S,{feature:"domainScope"})),u.default.createElement("tfoot",null,u.default.createElement("tr",null,u.default.createElement("th",null),u.default.createElement(y,{current:!0}),u.default.createElement("th",null))))}const M=c.default.div`
	position: sticky;
	bottom: -30px;
	margin: -30px;
	border-top: ${e=>e.theme.hairlineBorder};
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: ${e=>e.theme.spaces.standard};
	background-color: ${e=>e.theme.colors.background.overlay};
	margin-top: ${e=>e.theme.spaces.double};
	padding: 30px;
`},2813:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const t=e.licenses.length>0;return u.default.createElement(u.default.Fragment,null,e.header&&t&&u.default.createElement(d.Label.Regular,{inset:!0},e.header),u.default.createElement(d.Card,{style:{overflow:"hidden"}},t?e.licenses.map((e=>u.default.createElement(M,{key:e.ulid,...e}))):u.default.createElement(y,null)),e.footer&&t&&u.default.createElement(p,null,e.footer))};const u=o(n(6540)),c=i(n(1479)),s=n(2117),d=n(2034),f=n(2538),m=n(3082),p=(0,c.default)(d.Paragraph.Small)`
	color: ${e=>e.theme.colors.text.tertiary};
	padding: 0px ${e=>e.theme.spaces.standard};
`,h=c.default.div`
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: ${e=>e.theme.spaces.minimal};
`,g=(0,c.default)(d.Round.Small)`
	color: ${e=>e.theme.colors.tint.purple};
`,b=(0,c.default)(d.Paragraph.Small)`
	margin-top: ${e=>e.theme.spaces.minimal};
	margin-bottom: ${e=>e.theme.spaces.standard};
`,v=c.default.div`
	align-self: stretch;
	display: flex;
	flex-direction: column;
	margin: -10px;
`;function y(){const{t:e}=(0,s.useTranslation)("account.featureComparisonModal"),t=(0,u.useCallback)((()=>{m.OpenExternalLinkMessage.send("https://web.one-sec.app/store")}),[]);return u.default.createElement(h,null,u.default.createElement(g,null,e("title")),u.default.createElement(d.Heading.Regular,null,e("subtitle")),u.default.createElement(b,null,e("description")),u.default.createElement(d.Button.Primary,{small:!0,onClick:t},e("subscribeNow")),u.default.createElement(v,null,u.default.createElement(f.FeatureComparisonTable,null)))}const E=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: ${e=>e.theme.spaces.minimal};
	padding: ${e=>e.theme.spaces.standard};
	border-bottom: ${e=>e.theme.hairlineBorder};

	/* Undo card inset */
	margin: 0 -${e=>e.theme.spaces.standard};

	&:first-child {
		margin-top: -${e=>e.theme.spaces.standard};
	}

	&:last-child {
		margin-bottom: -${e=>e.theme.spaces.standard};
		border-bottom: none;
	}

	cursor: pointer;
	transition: 0.1s linear background-color;
	background-color: none;

	&:hover {
		background-color: ${e=>e.theme.colors.background.overlay};
	}
`,_=c.default.div`
	display: flex;
	flex-direction: column;
	gap: 5px;
	flex-grow: 1;
	flex-shrink: 0;
	margin-right: ${e=>e.theme.spaces.standard};
`,x=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: ${e=>e.theme.spaces.minimal};
`,w=(0,c.default)(d.Paragraph.Small)`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 5px;
	border-radius: 5px;
	border: 1px solid ${e=>e.theme.colors.text.tertiary};
	padding: 2px 5px;
	font-size: 12px;
	line-height: 150%;
	max-height: 1.5em;
	text-overflow: ellipsis;
	white-space: nowrap;
	overflow: hidden;
`,O={google_play:"GooglePlay",app_store:"AppStore",web:"Globe",system:"OneSec"},S={google_play:"Google Play",app_store:"App Store",web:"Web",system:"System"},k={active:"green",trial:"gray",grace:"gray",paused:"gray",expired:"red"};function M(e){const t=(0,u.useCallback)((()=>{m.OpenExternalLinkMessage.send(e.url)}),[e.url]);return u.default.createElement(E,{onClick:t},u.default.createElement(_,null,u.default.createElement(x,null,u.default.createElement(d.Heading.Regular,null,e.summary.title),u.default.createElement(d.Tag,{color:k[e.status]},e.status)),u.default.createElement(d.Paragraph.Small,null,e.summary.description)),u.default.createElement(w,{style:{flexShrink:0}},u.default.createElement(d.Icon,{name:O[e.summary.platform],size:14}),S[e.summary.platform]),u.default.createElement(w,null,u.default.createElement(d.Icon,{name:"UserRegular",size:14}),e.summary.assignee),u.default.createElement(d.Icon,{name:"ChevronRight",size:20}))}},3807:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.CustomDurationInput=function(e){const{t}=(0,d.useTranslation)("block.editModal.scheduleField"),{t:n}=(0,d.useTranslation)("common"),a=(0,u.useRef)(null),l=10080,r=(0,u.useCallback)((()=>{e.disabled||(a.current?.focus(),e.onClick())}),[e.onClick,e.disabled]),o=(0,u.useCallback)((()=>{e.disabled||(e.onClick(),a.current?.select())}),[e.onClick,e.disabled]),i=(0,u.useCallback)((t=>{const n=Number(t.target.value);isNaN(n)||!Number.isInteger(n)||n<0||e.onChange(n)}),[e.onChange]),c=(0,u.useCallback)((t=>{e.onChange(Math.min(Math.max(e.value+t,5),l))}),[e.onChange,e.value]),p=(0,u.useCallback)((t=>{e.disabled||(e.selected||r(),t?.stopPropagation(),c(-1))}),[e.onChange,e.value]),h=(0,u.useCallback)((t=>{e.disabled||(e.selected||r(),t?.stopPropagation(),c(1))}),[e.onChange,e.value]),x=e=>Math.min(e,20)+5*Math.max(e-20,0),w=_((t=>{if(e.disabled)return;e.selected||r();const n=x(t);c(-n)}),{onClick:p}),O=_((t=>{if(e.disabled)return;e.selected||r();const n=x(t);c(n)}),{onClick:h}),S=(0,u.useCallback)((e=>{"."!==e.key&&","!==e.key||e.preventDefault()}),[]),k=(0,u.useCallback)((()=>{if(a.current){const t=Math.min(Math.max(parseInt(a.current.value,10),5),l);e.onChange(t)}}),[e.onChange]);return u.default.createElement(g,{onClick:r,selected:e.selected,disabled:e.disabled},u.default.createElement(b,null,t("other"),":"),u.default.createElement(y,{ref:a,type:"number",value:e.value,onChange:i,onKeyDown:S,onBlur:k,onFocus:o,inputMode:"numeric",min:5,max:l,disabled:e.disabled}),u.default.createElement(v,null,n("timeUnits.minutes.plural")),u.default.createElement(E,{...w(),style:{marginLeft:8},disabled:e.disabled||e.value<=5},u.default.createElement(s.Icon,{size:16},u.default.createElement(f.FontAwesomeIcon,{icon:m.faMinus}))),u.default.createElement(E,{...O(),disabled:e.disabled||e.value>=l},u.default.createElement(s.Icon,{size:16},u.default.createElement(f.FontAwesomeIcon,{icon:m.faPlus}))))};const u=o(n(6540)),c=i(n(1479)),s=n(2034),d=n(2117),f=n(982),m=n(8102),p=n(3571),h=n(4158),g=(0,c.default)(h.Clockface)`
	width: unset;
	flex-grow: 1;
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: flex-start;
	gap: 4px;
	padding-left: 20px;
	padding-right: 15px;
`,b=(0,c.default)(s.Paragraph.Small)`
	font-weight: 500;
`,v=(0,c.default)(b)`
	color: ${e=>e.theme.colors.text.tertiary};
`,y=(0,c.default)(b.withComponent(s.TransparentInput))`
	flex-grow: 1;
	text-align: right;

	&::-webkit-outer-spin-button,
	&::-webkit-inner-spin-button {
		-webkit-appearance: none;
		margin: 0;
	}

	&[type='number'] {
		-moz-appearance: textfield;
		appearance: textfield;
	}
`,E=(0,c.default)(s.Button.Secondary)`
	width: 24px;
	height: 24px;
	border-radius: 50%;
	background-color: ${e=>e.theme.colors.background.overlay};

	display: flex;
	align-items: center;
	justify-content: center;
`;function _(e,t){const{interval:n=100,threshold:a,onClick:l}=t??{},r=(0,u.useRef)(null),o=(0,u.useCallback)((()=>{r.current&&(e(r.current),r.current++,setTimeout(o,n))}),[r,e,n]);return(0,p.useLongPress)((()=>{r.current=1,o()}),{threshold:a,onFinish:()=>r.current=null,onCancel:(e,t)=>{t.reason===p.LongPressCallbackReason.CancelledByRelease&&l?.(e)}})}},3870:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{value:e,loading:t,save:n}=(0,s.useBlockSchedules)(),{id:a}=(0,c.useParams)(),l=(0,d.useNowEvery)("minute"),r=((0,f.useConfirm)(),(0,u.useMemo)((()=>e?.find((e=>e.id===a))),[e,a])),o=(0,u.useMemo)((()=>r?(0,s.sessionsFromSchedule)(r,l):null),[r,l]),i=(0,u.useMemo)((()=>r?{name:r.name,icon:r.icon,blockedHosts:r.blockedHosts,allowLeavingEarly:r.allowLeavingEarly,schedule:r.schedule,recurring:!0}:null),[r,a]),p=(0,u.useCallback)((async()=>{e&&await n(e.filter((e=>e.id!==a)))}),[e,n,a]),h=(0,u.useCallback)((e=>(0,f.isBlockScheduleRelaxed)(r,e)),[r]),g=(0,u.useCallback)((async t=>{e&&await n(e.map((e=>e.id===a?{...e,name:t.name,icon:t.icon,blockedHosts:t.blockedHosts,allowLeavingEarly:t.allowLeavingEarly,schedule:t.schedule}:e)))}),[e,n,a]),b=(0,u.useMemo)((()=>!!o&&o.length>0),[o]),v=(0,u.useMemo)((()=>!r?.allowLeavingEarly&&b),[r,b]);if(!r)return t?null:u.default.createElement(c.Navigate,{to:"/block",replace:!0});return u.default.createElement(m.default,{onRemove:p,isRelaxed:h,onSave:g,canSubmit:!t,blockScheduleId:a,...i,isActive:b,isInStrictMode:v})};const u=o(n(6540)),c=n(2648),s=n(6743),d=n(1889),f=n(600),m=i(n(9455))},3900:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const l=a(n(6540)),r=n(5338);n(2545);const o=a(n(341));n(2117);const i=document.getElementById("root");(0,r.createRoot)(i).render(l.default.createElement(l.default.StrictMode,null,l.default.createElement(o.default,null)))},4128:(e,t,n)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.useRouterModal=function(){const e=(0,l.useNavigate)(),[t,n]=(0,a.useState)(!0),r=(0,a.useCallback)((()=>{e(-1)}),[e]);return{open:t,onClose:()=>{n(!1),setTimeout(r,200)},setVisible:e=>{n(e)}}};const a=n(6540),l=n(2648)},4158:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.Clockface=t.CLOCKFACE_RADIUS=t.CLOCKFACE_SIZE=void 0;const l=a(n(1479)),r=n(7437);t.CLOCKFACE_SIZE=60,t.CLOCKFACE_RADIUS=t.CLOCKFACE_SIZE/2,t.Clockface=l.default.div`
	position: relative;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;

	width: ${t.CLOCKFACE_SIZE}px;
	height: ${t.CLOCKFACE_SIZE}px;
	padding: 10px;
	box-sizing: border-box;

	background-color: ${e=>e.theme.colors.background.main};
	border-radius: ${t.CLOCKFACE_RADIUS}px;
	z-index: 1;
	user-select: none;
	cursor: ${e=>e.disabled?"default":"pointer"};

	transition: box-shadow 0.2s linear;

	${e=>!e.disabled&&r.css`
			&:hover svg {
				opacity: 0.8;
			}
		`}

	${e=>e.selected&&r.css`
			box-shadow:
				0 0 0 2px ${e.theme.colors.background.overlay},
				0 0 0 4px ${e.theme.colors.tint.purple};
		`}

		${e=>e.disabled&&!e.selected&&r.css`
			opacity: 0.7;
		`}
`},4210:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{t:e}=(0,r.useTranslation)("customize.optionSettings");(0,o.useTheme)();return l.default.createElement(l.default.Fragment,null,l.default.createElement(u.Label.Regular,{inset:!0,style:{paddingTop:"40px"}},e("label")),l.default.createElement(d,null,l.default.createElement(c.default,null),l.default.createElement(s.default,null)))};const l=a(n(6540)),r=n(2117),o=n(7437),i=a(n(1479)),u=n(2034),c=a(n(7530)),s=a(n(1424)),d=(0,i.default)(u.Card)`
	gap: ${e=>e.theme.spaces.standard};
`},4418:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const{t}=(0,o.useTranslation)("suggestions");return l.default.createElement(u,{onClick:e.onClick},l.default.createElement(c,{src:e.imageSrc}),l.default.createElement(s,null,l.default.createElement(i.Label.Small,null,t("authorLabel",{author:e.author})),l.default.createElement(i.Heading.Regular,null,e.title),l.default.createElement(i.Paragraph.Small,null,e.description)))};const l=a(n(6540)),r=a(n(1479)),o=n(2117),i=n(2034),u=(0,r.default)(i.Card)`
	flex-direction: row;
	gap: 30px;
	align-items: center;
	overflow: hidden;
	cursor: pointer;
`,c=r.default.div`
	--size: 200px;
	background-color: ${e=>e.theme.colors.background.overlay};
	background-size: cover;
	width: var(--size);
	height: var(--size);
	flex-shrink: 0;
	margin: -${e=>e.theme.spaces.standard};
	margin-right: 0;

	${e=>e.src&&`\n\t\tbackground-image: url(${e.src});\n\t`}
`,s=r.default.div`
	display: flex;
	flex-direction: column;
	gap: ${e=>e.theme.spaces.minimal};
`},4615:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{loading:e,user:t,profile_url:n,billing_url:a,licenses_section:r}=(0,o.useProfile)();return e||!t?l.default.createElement(s,null,l.default.createElement(i.Icon,{name:"Spinner",size:30})):l.default.createElement(l.default.Fragment,null,l.default.createElement(u.default,{user:t,profileUrl:n,billingUrl:a}),l.default.createElement(d,null),l.default.createElement(c.default,{...r}))};const l=a(n(6540)),r=a(n(1479)),o=n(3003),i=n(2034),u=a(n(1184)),c=a(n(2813)),s=r.default.div`
	display: flex;
	align-items: center;
	justify-content: center;
	flex-basis: 100% !important;
	height: 200px;
`,d=r.default.div`
	height: ${e=>e.theme.spaces.standard};
`},4783:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const{t}=(0,f.useTranslation)("block.editModal"),n=(0,s.useTheme)(),a=(0,u.useRef)(null),{width:l}=(0,m.useResizeObserver)({ref:a}),[r,o]=(0,u.useState)(!1),[i,c]=(0,u.useState)(e.name),E=(0,u.useCallback)((()=>{const t=i.trim(),n=""===t?e.defaultName:t;e.onChangeName(n),o(!1)}),[i]);return(0,u.useEffect)((()=>{c(e.name)}),[e.name,c]),u.default.createElement(h,{tabIndex:0,autoFocus:!0},e.editable?u.default.createElement(p.default.Editable,{icon:e.icon,onChange:e.onChangeIcon}):u.default.createElement(p.default,{icon:e.icon}),u.default.createElement(g,null,e.isNew&&u.default.createElement(b,{ref:a,editable:e.editable},t("newPrefix")," "),e.editable&&r?u.default.createElement(v,{value:i,placeholder:e.defaultName,onChange:e=>c(e.target.value.slice(0,30)),onBlur:E,style:l?{paddingLeft:l+5,marginLeft:-l-5}:{},onKeyDown:e=>"Enter"===e.key&&e.currentTarget.blur(),autoFocus:!0}):u.default.createElement(d.Heading.Large,null,e.name)),e.editable&&u.default.createElement(y,{onClick:()=>o(!0)},u.default.createElement(d.Icon,{name:"Edit",color:n.colors.text.tint.purple,size:20})))};const u=o(n(6540)),c=i(n(1479)),s=n(7437),d=n(2034),f=n(2117),m=n(5103),p=i(n(2064)),h=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 15px;
	height: 36px;

	&:focus {
		outline: none;
	}
`,g=c.default.div`
	display: flex;
	flex-direction: row;
`,b=(0,c.default)(d.Heading.Large)`
	${e=>e.editable&&s.css`
			color: ${e.theme.colors.text.tertiary};
		`}
`,v=(0,c.default)(d.Heading.Large.withComponent(d.TransparentInput))`
	padding: 5px;
	margin: -5px;
	transition: 0.1s linear outline;
	outline-color: ${e=>""===e.value?e.theme.colors.tint.red:e.theme.colors.tint.purple};
	outline-style: solid;
	outline-width: 0px;
	border-radius: 5px;
	width: fit-content;
	field-sizing: content;

	&:focus {
		outline-width: 2px;
	}
`,y=(0,c.default)(d.Button.Tertiary)`
	padding: 8px;
`},5081:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const l=a(n(1479)).default.img`
	user-select: none;
	pointer-events: none;
	width: 120px;
	height: 120px;
	border-radius: 50%;
	background: ${e=>e.theme.colors.background.overlay};
`;t.default=l},5714:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{t:e}=(0,d.useTranslation)("overview"),{preventedAttemptsIndication:t,last24HoursPreventedCount:n,annualPredictedPreventedCount:a,populatedEnough:l}=(0,m.useWebsitesStatsSummary)();return u.default.createElement(p,null,l?u.default.createElement(u.default.Fragment,null,u.default.createElement(h,null,u.default.createElement(c.Heading.Large,null,e("summary.title"))),u.default.createElement(g,null,u.default.createElement(f.StatRow,null,u.default.createElement(f.default,{value:Math.round(t),type:"prevented"}),u.default.createElement(f.default,{value:Math.round(60*t*3),type:"timeSaved"}))),u.default.createElement(f.StatsCard,{type:"last24Hours",subject:e("stats.allWebsites"),stats:{prevented:n??0}}),u.default.createElement(f.StatsCard,{type:"annualizedPrediction",subject:e("stats.allWebsites"),stats:{prevented:Math.round(a)}})):u.default.createElement(u.default.Fragment,null,u.default.createElement(h,{style:{flexBasis:"auto",minWidth:"180px"}},u.default.createElement(c.Heading.Large,null,e("summary.title"))),u.default.createElement(g,{style:{flexGrow:1,flexDirection:"row",gap:"15px"}},u.default.createElement(c.Icon,{name:"CircleInfo",color:"rgba(255, 255, 255, 0.7)"}),u.default.createElement(c.Paragraph.Regular,{style:{color:"white"}},e("summary.empty")))))};const u=i(n(6540)),c=n(2034),s=i(n(1479)),d=n(2117),f=o(n(1134)),m=n(3003),p=(0,s.default)(c.TwoGrid)`
	padding-top: ${e=>e.theme.spaces.standard};
`,h=(0,s.default)(c.Card)`
	position: relative;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;
	position: relative;

	overflow: hidden;
	background: none;

	&::before {
		content: '';
		display: block;
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		background-color: ${e=>e.theme.colors.tint.purple};
		opacity: 20%;
	}

	> div {
		z-index: 1;
	}

	* {
		color: ${e=>e.theme.colors.text.highlight} !important;
	}
`,g=(0,s.default)(c.Card)`
	position: relative;
	background: black;
	overflow: hidden;

	&::before {
		content: '';
		display: block;
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		background: linear-gradient(
			to left top,
			${e=>e.theme.colors.tint.blue} 0%,
			${e=>e.theme.colors.tint.purple} 100%
		);
		opacity: 65%;
	}

	> div {
		z-index: 1;

		> div {
			div:first-child {
				color: white !important;
			}

			div:last-child {
				color: rgba(255, 255, 255, 80%) !important;
			}
		}
	}
`},6026:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{t:e}=(0,r.useTranslation)("overview");(0,o.useNavigate)(),s.articles[0];return l.default.createElement(l.default.Fragment,null,l.default.createElement(i.PageContainer,null,l.default.createElement(i.Heading.Huge,null,e("title")),l.default.createElement(u.default,null),l.default.createElement(c.default,null)))};const l=a(n(6540)),r=n(2117),o=n(2648),i=n(2034),u=a(n(5714)),c=a(n(2330)),s=n(1278)},6386:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const{t}=(0,i.useTranslation)("overview.websiteDetail"),{value:n,setValue:a,save:r,loading:o}=(0,c.useWebsiteSettings)(e.website.host);return(0,c.useAutosave)(r,o),l.default.createElement(m,null,l.default.createElement(v,{website:e.website,loading:o,settings:n,onChange:e=>a({...n,...e})}),l.default.createElement(b,{website:e.website,loading:o,settings:n,onChange:e=>a({...n,...e})}))};const l=a(n(6540)),r=a(n(1479)),o=n(7437),i=n(2117),u=n(2034),c=n(3003),s=n(6440),d=a(n(2538)),f=n(625),m=r.default.div`
	display: flex;
	flex-direction: column;
	padding: ${e=>e.theme.spaces.minimal};
	padding-bottom: 0;
	gap: ${e=>e.theme.spaces.standard};
	flex-grow: 1;
`,p=r.default.div`
	display: flex;
	flex-direction: column;
	gap: 8px;
`,h=(0,r.default)(u.Button.Primary)`
	background-color: ${e=>e.theme.colors.background.overlay};
	text-align: left;
	font-weight: 400;
	font-size: 15px;
	color: ${e=>e.theme.colors.text.secondary};
	border-radius: 5px;
	padding: 12px 15px;
	display: flex;
	justify-content: space-between;
`,g=r.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 8px;

	*:last-child {
		padding: 0 4px;
		line-height: 1.5;
	}
`;function b(e){const{t}=(0,i.useTranslation)("overview.websiteDetail"),n=(0,o.useTheme)(),{open:a,modalProps:r}=(0,u.useModalOpen)();return l.default.createElement(p,null,l.default.createElement(u.Label.Small,null,t("interventionSettings.label")),l.default.createElement(h,{onClick:()=>!e.loading&&a()},l.default.createElement(g,null,l.default.createElement("span",null,t("interventionSettings.customize")),e.settings?.interventionDisabled&&l.default.createElement(u.Tag,{color:"yellow"},t("interventionDisabled"))),l.default.createElement(u.Icon,{name:e.loading?"Spinner":"Settings",size:20,color:n.colors.text.tertiary})),l.default.createElement(f.InterventionSettingsModal,{onChange:e.onChange,website:e.website,settings:e.settings,...r}))}function v(e){const{t}=(0,i.useTranslation)("overview.websiteDetail"),n=(0,c.useFeature)("domainScope"),a=(0,o.useTheme)(),{open:r,modalProps:f}=(0,u.useModalOpen)();return l.default.createElement(p,null,l.default.createElement(u.Label.Small,null,t("domainScope.label")),l.default.createElement(h,{onClick:()=>!e.loading&&r()},t("domainScope.customize"),l.default.createElement(u.Icon,{name:e.loading?"Spinner":"Paperclip",size:20,color:a.colors.text.tertiary})),n?l.default.createElement(s.DomainScopeModal,{onChange:e.onChange,website:e.website,settings:e.settings,...f}):l.default.createElement(d.default,{origin:"domainScope",...f}))}},6440:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.ModalSaveButton=t.ModalFooter=t.Explanation=t.ModalContent=t.Field=void 0,t.DomainScopeModal=function(e){const{t:n}=(0,d.useTranslation)("overview.websiteDetail.domainScope.modal"),a=", ",[l,r]=(0,u.useState)([]),o=l.map((e=>e.value)).join(a),i=e.website.host,c=i.includes("/"),p=e.settings?.associatedDomains??[],h=(0,u.useMemo)((()=>[{value:i,fixed:!0,valid:!0},...p.map((e=>({value:e,fixed:!1,valid:!0})))]),[i,p]),[g,_]=(0,u.useState)([]),x=g.map((e=>e.value)).join(a),w=e.settings?.allowedSubdomains??[],O=(0,u.useMemo)((()=>w.map((e=>({value:e,valid:!0})))),[w]),[S,k]=(0,u.useState)([]),M=S.map((e=>E(e.value))).join(a),C=e.settings?.allowedPaths??[],P=(0,u.useMemo)((()=>C.map((e=>({value:e,valid:!0})))),[C]),j=(0,u.useCallback)((()=>{r(h),_(O),k(P)}),[h,O,P,r,_,k]);(0,u.useEffect)(j,[e.website,e.settings]);const I=(0,u.useCallback)((e=>{let t=e.toLowerCase().split(a[0]).filter((e=>e.length>=1)).map(((e,t)=>{const n=e.trim();return{value:n,fixed:0===t,valid:(0,f.getWebsiteHosts)(n.trim()).length>0}}));if(0===t.length)t=[{value:i,fixed:!0,valid:!0}];else{const e=t[0].value;if(e.startsWith(i)&&e!==i){const n=e.slice(i.length).trim();t.splice(1,0,{value:n,fixed:!1,valid:(0,f.getWebsiteHosts)(n).length>0})}t[0]={value:i,fixed:!0,valid:!0}}r(t)}),[i,r]),R=(0,u.useCallback)((()=>{const e=l.filter((e=>e.valid)),t=s.default.uniqBy(e,(e=>e.value.trim()));r(t)}),[l,r]),T=(0,u.useCallback)((e=>{const t=e.toLowerCase().split(a[0]).filter((e=>e.length>=1)).map((e=>{const t=e.trim(),n=[t,i].join(".");return{value:t,valid:(0,f.getWebsiteHosts)(n).length>0}}));_(t)}),[_]),$=(0,u.useCallback)((()=>{const e=g.filter((e=>e.valid)).map((e=>{const t=l.find((t=>e.value.endsWith(t.value.trim())));if(t){const n=e.value.length-t.value.length-1;return{value:e.value.substring(0,n),valid:!0}}return e})),t=s.default.uniqBy(e,(e=>e.value.trim()));_(t)}),[g,_]),A=(0,u.useCallback)((e=>{const t=e.split(a[0]).filter((e=>e.length>=1)).map((e=>{let t=e.trim();t.startsWith("/")||(t=`/${t}`);const n=t.split("/").slice(1),a=n.filter(Boolean),l=i.split("/").slice(1).filter(Boolean),r=l.length>0?"/"+l.join("/"):"",o=`https://${i}/${a.join("/")}`;return{value:n.some(Boolean)||e.trim().startsWith("/")?n:[],valid:new URL(o).pathname.startsWith(r+t)&&a.length>0}}));k(t)}),[k]),D=(0,u.useCallback)((()=>{const e=S.filter((e=>e.valid)),t=s.default.uniqBy(e,(e=>e.value.join("/")));k(t)}),[S,k]),B=l.some((e=>!e.valid)),F=g.some((e=>!e.valid)),H=S.some((e=>!e.valid)),L=!(s.default.isEqual(l,h)&&s.default.isEqual(g,O)&&s.default.isEqual(S,P)),N=!B&&!F&&!H&&L;return u.default.createElement(m.Modal,{title:n("title"),open:e.open,onClose:()=>{j(),e.onClose()}},u.default.createElement(t.ModalContent,null,u.default.createElement(t.Field,null,u.default.createElement(m.Label.Small,null,n("activeDomainsField.label")),u.default.createElement(b,{value:o,type:"text",onKeyDown:e=>{a.includes(e.key)&&!o.endsWith(a)&&(I(o+a),e.preventDefault())},onChange:e=>I(e.target.value),onBlur:R},l.map(((e,t)=>{const n=t>0,r=l.length>t+1,o=e.value+t,i=n?a.slice(1):"",c=r?a[0]:"",s=i+e.value+c;return e.fixed?u.default.createElement(v,{key:o},s):e.valid?u.default.createElement("span",{key:o},s):u.default.createElement(y,{key:o},s)}))),u.default.createElement(t.Explanation,null,n("activeDomainsField.explanation",{subject:e.website.name}))),u.default.createElement(t.Field,null,u.default.createElement(m.Label.Small,null,n("excludePathsField.label")),u.default.createElement(b,{value:M,type:"text",onKeyDown:e=>{a.includes(e.key)&&!M.endsWith(a)&&(A(M+a),e.preventDefault())},onChange:e=>A(e.target.value),onBlur:D,placeholder:n("excludePathsField.placeholder")},S.map(((e,t)=>{const n=t>0,l=S.length>t+1,r=E(e.value),o=r+t,i=(n?a.slice(1):"")+r+(l?a[0]:"");return e.valid?u.default.createElement("span",{key:o},i):u.default.createElement(y,{key:o},i)}))),u.default.createElement(t.Explanation,null,n("excludePathsField.explanation",{host:i}))),!c&&u.default.createElement(t.Field,null,u.default.createElement(m.Label.Small,null,n("excludeSubdomainsField.label")),u.default.createElement(b,{value:x,type:"text",onKeyDown:e=>{a.includes(e.key)&&!x.endsWith(a)&&(T(x+a),e.preventDefault())},onChange:e=>T(e.target.value),onBlur:$,placeholder:n("excludeSubdomainsField.placeholder")},g.map(((e,t)=>{const n=t>0,l=g.length>t+1,r=e.value+t,o=n?a.slice(1):"",i=l?a[0]:"",c=o+e.value+i;return e.valid?u.default.createElement("span",{key:r},c):u.default.createElement(y,{key:r},c)}))),u.default.createElement(t.Explanation,null,n("excludeSubdomainsField.explanation",{host:i})))),u.default.createElement(t.ModalFooter,null,u.default.createElement(t.ModalSaveButton,{onClick:N?()=>{R(),$(),D();const t=l.slice(1).map((e=>e.value)),n=g.map((e=>e.value)),a=S.map((e=>e.value));e.onChange({associatedDomains:t,allowedSubdomains:n,allowedPaths:a}),e.onClose()}:void 0,disabled:!N},n("save"))))};const u=o(n(6540)),c=i(n(1479)),s=i(n(2543)),d=n(2117),f=n(345),m=n(2034);t.Field=c.default.div`
	display: flex;
	flex-direction: column;
	gap: 8px;
`,t.ModalContent=c.default.div`
	display: flex;
	flex-direction: column;
	gap: 30px;
`;const p=c.default.div`
	display: flex;
	flex-direction: column;
	position: relative;
`,h=(0,c.default)(m.Input)`
	color: transparent;
	caret-color: ${e=>e.theme.colors.text.secondary};
`,g=m.Input.withComponent(c.default.div`
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	pointer-events: none;
	background-color: transparent !important;
	outline: none !important;
`);function b(e){const{children:t,...n}=e;return u.default.createElement(p,null,u.default.createElement(h,{...n,spellCheck:"false"}),u.default.createElement(g,null,t))}const v=c.default.span`
	color: ${e=>e.theme.colors.text.tint.purple};
`,y=c.default.span`
	color: ${e=>e.theme.colors.text.tint.red};
`;t.Explanation=(0,c.default)(m.Paragraph.Small)`
	color: ${e=>e.theme.colors.text.tertiary};
	opacity: 0.7;
	margin-top: 1px;
`,t.ModalFooter=c.default.div`
	display: flex;
	flex-direction: row;
	justify-content: flex-end;
	gap: ${e=>e.theme.spaces.minimal};
	margin-top: ${e=>e.theme.spaces.double};
`,t.ModalSaveButton=(0,c.default)(m.Button.Secondary)`
	color: ${e=>e.theme.colors.text.tint.purple};
`;(0,c.default)(m.Card)`
	gap: ${e=>e.theme.spaces.minimal};
	margin: ${e=>e.theme.spaces.minimal} 0;
`,c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: ${e=>e.theme.spaces.minimal};
`;const E=e=>e.length>0?`/${e.join("/")}`:""},6632:(e,t,n)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const[t,n]=(0,a.useState)(null),[r,o]=(0,a.useState)(null),[i,u]=(0,a.useState)([]),c=(0,a.useRef)([]);(0,a.useLayoutEffect)((()=>{const t=c.current;if(!t||0===t.length||t.length!==e.length)return;const a=new ResizeObserver((e=>{const t=e[0].target;n(t.offsetLeft+l.BAR_SIZE/2),o(t.offsetWidth-l.BAR_SIZE),u(e.map((e=>e.target.offsetTop)))}));return c.current.forEach((e=>{a.observe(e)})),()=>{a.disconnect()}}),[e,n,o,u]);const s=(0,a.useCallback)(((e,t)=>{c.current[t]=e}),[]);(0,a.useEffect)((()=>{c.current=c.current.slice(0,e.length),u((t=>t.slice(0,e.length)))}),[e,u]);const d=(0,a.useCallback)((e=>{if(!e||!t||!r)return{time:0,day:null,dayTop:null,dayBottom:null,inTrackBounds:!1};const n=(e.x-t)/r,a=24*Math.min(Math.max(n,0),1),o=Math.round(a/l.TIME_SNAP_INTERVAL)*l.TIME_SNAP_INTERVAL,u=i.findIndex((t=>e.y<t)),c=-1===u?i.length-1:0===u?null:u-1,s=i.findLastIndex((t=>e.y>t+l.BAR_SIZE)),d=s===i.length-1?null:s+1,f=c===d?c:null;return{time:o,day:f,dayTop:c,dayBottom:d,inTrackBounds:null!==f&&e.x>=t-l.BAR_SIZE/2&&e.x<=t+r+l.BAR_SIZE/2}}),[t,r,i]),f=(0,a.useMemo)((()=>r?l.MARKER_SIZE/r*24:0),[r]),m=(0,a.useCallback)(((e,t)=>{const n={x:Math.min(e.x,t.x),y:Math.min(e.y,t.y)},a={x:Math.max(e.x,t.x),y:Math.max(e.y,t.y)},{time:r,dayBottom:o}=d(n),{time:i,dayTop:u}=d(a),c=Math.min(Math.max(r+l.MIN_BLOCK_DURATION,i),24),s=Math.min(r,c-l.MIN_BLOCK_DURATION),f=e.x>t.x!=e.y>t.y,[m,p]=f?[u-o,0]:[0,u-o];return Array.from({length:u-o+1},((e,t)=>({day:o+t,startHour:s,endHour:c,tooltip:t===m&&t===p?"both":t===m?"start":t===p?"end":void 0})))}),[d]);return{setTrackRef:s,timeForOffset:d,blocksForSelection:m,handleSizeTime:f}};const a=n(6540),l=n(7848)},7032:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const{t}=(0,d.useTranslation)("block.editModal"),{t:n}=(0,d.useTranslation)("common"),a=(0,x.useTheme)(),l=function(){const{t:e,i18n:t}=(0,d.useTranslation)("block.editModal.scheduleField");return(0,u.useCallback)((n=>{if(null===n)return e("nonRecurringScheduleNoLimit");const a=(0,m.default)(1e3*n,{language:t.language.split("-")[0],fallbacks:["en"]});return e("nonRecurringScheduleDuration",{duration:a})}),[e])}(),r=(0,h.useFormatSchedule)(),{showAlert:o}=(0,s.useAlert)(),{value:i,save:c}=(0,y.useLocalStorage)(E.STRICT_MODE_ALERT_SHOWN_KEY,{timestamp:null}),C=(0,O.useFeature)("recurringBlock"),{open:P,modalProps:j}=(0,s.useModalOpen)(),[I,R]=(0,u.useState)(!1);(0,u.useEffect)((()=>T(!!C&&(e.recurring??!0))),[C,e.recurring]);const T=(0,u.useCallback)((e=>{C||!e?R(e):P()}),[C]),$=t(I?"defaultName.recurring":"defaultName.once"),[A,D]=(0,u.useState)(e.name??$),B=I?"calendar":"hand",[F,H]=(0,u.useState)(e.icon??B),[L,N]=(0,u.useState)(e.blockedHosts??[]),[z,W]=(0,u.useState)(e.allowLeavingEarly??!0),[K,U]=(0,u.useState)(e.schedule??[]),[Z,Y]=(0,u.useState)(void 0===e.duration?p.defaultDuration:e.duration),V=(0,u.useMemo)((()=>!I&&null===Z),[I,Z]),G=(0,u.useMemo)((()=>I&&(0,g.scheduleIsAlways)(K)),[I,K]),q=(0,u.useMemo)((()=>z||V||G),[V,z,G]),X=(0,u.useMemo)((()=>I?r(K):l(Z)),[K,Z]);(0,u.useEffect)((()=>{D(e.name??$),H(e.icon??B)}),[I]);const J=(0,u.useMemo)((()=>I?K.length>0:null===Z||Z>0),[I,K,Z]),Q=(0,u.useMemo)((()=>J&&A.length>0&&L.length>0),[J,A,L]),ee=(0,u.useCallback)((()=>{o({title:t("strictModeField.explanationDialog.title"),message:t("strictModeField.explanationDialog.message"),actions:[(0,s.dismissAction)(n("ok"))]})}),[o,t,n]);return(0,u.useEffect)((()=>{q||!i||i.timestamp||(c({timestamp:(0,_.default)().unix()}),ee())}),[q,i]),u.default.createElement(u.default.Fragment,null,u.default.createElement(s.Modal,{title:u.default.createElement(f.default,{editable:I,name:A,defaultName:$,onChangeName:D,icon:F,onChangeIcon:H,isNew:!e.isUpdate}),open:e.open,onClose:e.onClose},u.default.createElement(s.Separator,null),u.default.createElement(b.Form,null,u.default.createElement(b.Field,null,u.default.createElement(s.Label.Small,null,t("websitesField.label")),u.default.createElement(w.default,{initialHosts:e.blockedHosts,disallowDeselect:e.isInStrictMode,onChange:N,onCreateWebsite:async e=>{await(0,k.updateWebsiteSettings)(e.host,{interventionDisabled:!0})}})),u.default.createElement(b.Field,null,u.default.createElement(s.Label.Small,null,t("strictModeField.label")),u.default.createElement(b.InputWrapper,{style:{justifyContent:"space-between"}},u.default.createElement(s.Paragraph.Small,{style:{opacity:V||G?.7:1,transition:"opacity 0.1s linear"}},t("strictModeField.allowLeavingEarly"),u.default.createElement(M,{onClick:ee},u.default.createElement(s.Icon,{name:"CircleInfo",color:a.colors.text.tertiary,size:20}))),u.default.createElement(s.Switch,{disabled:V||G||e.isInStrictMode,checked:q,onChange:e=>W(e)})),u.default.createElement(b.FieldHintWrapper,{style:{maxHeight:V||G?28.5:0}},u.default.createElement(b.FieldHint,null,t(V?"strictModeField.noLimitHint":"strictModeField.alwaysHint")))),u.default.createElement(b.Field,null,u.default.createElement(s.Label.Small,null,t("scheduleField.label")),u.default.createElement(v.default,{header:u.default.createElement(b.ScheduleHeader,null,u.default.createElement(b.ScheduleDescription,{valid:J},X),!e.isUpdate&&u.default.createElement(u.default.Fragment,null,u.default.createElement(b.ToggleButton,{small:!0,onClick:e=>{e.stopPropagation(),T(!0)},active:I},t("scheduleField.recurring")),u.default.createElement(b.ToggleButton,{small:!0,onClick:e=>{e.stopPropagation(),T(!1)},active:!I},t("scheduleField.once")))),startsOpen:!e.isUpdate},I?u.default.createElement(h.default,{initialBlocks:K,disabled:e.isInStrictMode,onChange:t=>!e.isInStrictMode&&U(t)}):u.default.createElement(p.DurationInput,{value:Z,onChange:Y,disabled:e.isInStrictMode})))),u.default.createElement(b.ModalFooter,null,e.isInStrictMode&&u.default.createElement(b.FieldHint,{style:{flexGrow:1}},t("disabledInStrictMode")),e.isUpdate&&u.default.createElement(s.Button.Primary,{action:"destructive",small:!0,onClick:e.isInStrictMode?void 0:e.onRemove,disabled:e.isInStrictMode},n("remove")),u.default.createElement(s.Button.Primary,{small:!0,disabled:!Q||!e.canSubmit,onClick:async()=>{Q&&e.canSubmit&&e.onSubmit({name:A,icon:F,blockedHosts:L,allowLeavingEarly:q,schedule:K,duration:Z,recurring:I})}},e.isUpdate?e.isActive||I?n("save"):t("startAgain"):t(I?"addToSchedule":"startNow")))),u.default.createElement(S.default,{origin:"recurringBlock",...j}))};const u=o(n(6540)),c=i(n(1479)),s=n(2034),d=n(2117),f=i(n(4783)),m=i(n(6123)),p=n(9700),h=o(n(9827)),g=n(1004),b=n(600),v=i(n(7984)),y=n(3003),E=n(5333),_=i(n(4353)),x=n(7437),w=i(n(2919)),O=n(920),S=i(n(2538)),k=n(4115),M=c.default.div`
	cursor: pointer;
	display: inline-block;
	margin-left: ${e=>e.theme.spaces.minimal};
	transform: translateY(2px);
	transition: opacity 0.1s linear;

	&:hover {
		opacity: 0.7;
	}
`},7398:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{host:e}=(0,d.useParams)(),{value:t,setValue:n,save:a,remove:l,loading:r}=(0,m.useConfiguredWebsite)(e),{save:o}=(0,m.useWebsiteSettings)(e);if((0,m.useAutosave)(a,r),!r&&!t)return u.default.createElement(d.Navigate,{to:"/overview",replace:!0});return u.default.createElement(u.default.Fragment,null,u.default.createElement(p.PageContainer,null,r?u.default.createElement(x,null,u.default.createElement(p.Icon,{name:"Spinner",size:30})):u.default.createElement(O,{website:t,onRemove:async()=>{await o(b.WEBSITE_SETTINGS_DEFAULTS),setTimeout((async()=>await l()),200)},onChangeName:e=>n({...t,name:e})})))};const u=o(n(6540)),c=i(n(1479)),s=n(7437),d=n(2648),f=n(2117),m=n(3003),p=n(2034),h=n(1134),g=i(n(6386)),b=n(5333),v=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 15px;
`,y=c.default.div`
	cursor: pointer;
	transition: 0.1s linear opacity;

	// Greater hit region
	padding: 10px;
	margin: -10px;

	&:hover {
		opacity: 0.5;
	}
`,E=(0,c.default)(p.TransparentInput)`
	color: ${e=>e.theme.colors.text.primary};
	font-weight: 700;
	font-size: 30px;
	line-height: 115%;

	padding: 5px;
	margin: -5px;

	transition: 0.1s linear outline;
	outline-color: ${e=>""===e.value?e.theme.colors.tint.red:e.theme.colors.tint.purple};
	outline-style: solid;
	outline-width: 0px;
	border-radius: 5px;

	&:focus {
		outline-width: 2px;
	}
`,_=(0,c.default)(p.TwoGrid)`
	padding-top: ${e=>e.theme.spaces.standard};
`,x=c.default.div`
	display: flex;
	align-items: center;
	justify-content: center;
	text-align: center;
	white-space: pre-line;
	flex-basis: 100% !important;
	height: 200px;
	margin-bottom: 20px;
`;function w(e){const{t}=(0,f.useTranslation)("overview.stats"),{summary:n,populatedEnough:a,loading:l}=(0,m.useSummarizedOpenAttempts)(e.website.host),r=e.website.name,o=n.averageWeeklyAttemptCount<=n.firstWeekAttemptCount?t("trendedDown"):t("trendedUp"),i=n.attemptsByWeek.length>1,c=Math.round(n.preventedAttemptsIndication),s=Math.round(n.annualPredictedPreventedCount);return l?u.default.createElement(x,null,u.default.createElement(p.Icon,{name:"Spinner",size:30})):a?u.default.createElement(u.default.Fragment,null,i?u.default.createElement(h.ChartCard,{type:"openAttempts",subject:r,data:n.attemptsByWeek.map((({date:e,attempts:t})=>({date:e,value:t.length})))}):u.default.createElement(x,null,u.default.createElement(p.Paragraph.Regular,{style:{opacity:"0.5"}},t("noChart",{subject:r}))),c>0&&u.default.createElement(h.StatsCard,{type:"preventedAttempts",subject:r,trended:o,from:n.firstWeekAttemptCount,to:Math.round(n.averageWeeklyAttemptCount),stats:{prevented:c}}),u.default.createElement(h.StatsCard,{type:"last24Hours",subject:r,stats:{prevented:n.last24HoursPreventedCount}}),s>0&&u.default.createElement(h.StatsCard,{type:"annualizedPrediction",subject:r,stats:{prevented:s}})):u.default.createElement(x,null,u.default.createElement(p.Paragraph.Regular,{style:{opacity:"0.5"}},t("notEnoughData")))}function O(e){const{t}=(0,f.useTranslation)("overview"),n=(0,s.useTheme)(),[a,l]=(0,u.useState)(!1),[r,o]=(0,u.useState)(e.website.name);return u.default.createElement(u.default.Fragment,null,u.default.createElement(v,null,u.default.createElement(y,{onClick:()=>history.back(),style:{marginRight:"0"}},u.default.createElement(p.Icon,{name:"ChevronLeft"})),u.default.createElement(p.FavIcon,{host:e.website.host,size:30}),a?u.default.createElement(E,{placeholder:t("websiteDetail.nameField.placeholder"),style:{flexGrow:1,marginRight:0},value:r,onChange:e=>o(e.target.value),onBlur:()=>{const t=r.trim(),n=""===t?e.website.name:t;e.onChangeName(n),o(n),l(!1)},onKeyDown:e=>"Enter"===e.key&&e.currentTarget.blur(),autoFocus:!0}):u.default.createElement(p.Heading.Huge,{style:{flexGrow:1}},e.website.name),u.default.createElement(p.Popover.Wrapper,null,u.default.createElement(y,null,u.default.createElement(p.Icon,{name:"Ellipsis",size:28})),u.default.createElement(p.Popover.Contents,null,u.default.createElement(p.Popover.ActionCell,{onClick:()=>l(!0)},u.default.createElement(p.Icon,{name:"Edit",size:20}),u.default.createElement(p.Paragraph.Regular,null,t("websiteDetail.editName"))),u.default.createElement(p.Popover.ActionCell,{onClick:e.onRemove},u.default.createElement(p.Icon,{name:"Trash",size:20,color:n.colors.text.tint.red}),u.default.createElement(p.Paragraph.Regular,{style:{color:n.colors.text.tint.red}},t("websiteDetail.remove")))))),u.default.createElement(_,null,u.default.createElement(w,{website:e.website}),u.default.createElement(g.default,{website:e.website})))}},7530:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.useIntentionalSwitchingSettings=d,t.default=function(){const{t:e}=(0,o.useTranslation)("customize.intentionalSwitchingSettings"),{value:t,setValue:n,save:a,loading:r}=d();(0,i.useAutosave)(a,r);const c=(0,i.useFormatDuration)(),f=[null,1,3,5,10].map((e=>e?60*e:null)).map((t=>({value:t,label:t?e("timeoutField.allowLeavingFor",{duration:c(t)}):e("timeoutField.allowOpeningOnce")})));return l.default.createElement(s,null,l.default.createElement(u.Paragraph.Regular,null,e("label")),l.default.createElement(u.Select,{value:f.find((e=>e.value===t?.timeout)),onChange:e=>n({...t,timeout:e.value}),options:f,isSearchable:!1,blurInputOnSelect:!0,maxMenuHeight:150,isDisabled:r}))};const l=a(n(6540)),r=a(n(1479)),o=n(2117),i=n(3003),u=n(2034),c=n(5333),s=r.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	justify-content: space-between;

	> :last-child {
		width: 300px;
	}
`;function d(){return(0,i.useLocalStorage)(c.INTENTIONAL_SWITCHING_SETTINGS_KEY,c.INTENTIONAL_SWITCHING_SETTINGS_DEFAULTS)}},7848:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.MIN_BLOCK_DURATION=t.TIME_SNAP_INTERVAL=t.MARKER_SIZE=t.BAR_SIZE=t.NO_TIME_MARKERS=void 0,t.NO_TIME_MARKERS=5,t.BAR_SIZE=16,t.MARKER_SIZE=8,t.TIME_SNAP_INTERVAL=.25,t.MIN_BLOCK_DURATION=.5},7984:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const t=(0,s.useTheme)(),n=(0,u.useRef)(null),{height:a}=(0,f.useResizeObserver)({ref:n}),l=(0,u.useRef)(null),{height:r}=(0,f.useResizeObserver)({ref:l}),[o,i]=(0,u.useState)(e.startsOpen??!1),[c,d]=(0,u.useState)(!1);(0,u.useEffect)((()=>{if(o){const e=setTimeout((()=>d(!0)),200);return()=>clearTimeout(e)}d(!1)}),[o]);const m=(0,u.useMemo)((()=>o?(a??0)+(r??0)+parseInt(t.spaces.standard)+5:r||24),[o,a,r]);return u.default.createElement(p,{style:{height:m,overflow:c?"visible":"hidden"}},u.default.createElement(h,{ref:l,onClick:()=>i(!o)},u.default.createElement(b,{open:o}),e.header),u.default.createElement("div",{ref:n},e.children))};const u=o(n(6540)),c=i(n(1479)),s=n(7437),d=n(2034),f=n(5103),m=n(600),p=(0,c.default)(m.InputWrapper)`
	flex-direction: column;
	align-items: flex-start;
	gap: ${e=>e.theme.spaces.standard};
	transition: height 0.2s ease-out;

	> * {
		width: 100%;
	}
`,h=(0,c.default)(d.Paragraph.Small)`
	cursor: pointer;
	display: flex;
	flex-direction: row;
	align-items: center;
	margin-left: -5px;
	gap: ${e=>e.theme.spaces.minimal};
	width: calc(100% + 7.5px);
`,g=(0,c.default)(d.Icon)`
	transition: transform 0.1s ease-out;
	transform: rotate(${e=>e.rotated?"0deg":"-90deg"});
	flex-shrink: 0;
`;function b(e){const t=(0,s.useTheme)();return u.default.createElement(g,{name:"CaretDown",color:t.colors.text.tertiary,rotated:e.open})}},8065:function(e,t,n){var a=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const{t:e}=(0,r.useTranslation)("common"),{t}=(0,r.useTranslation)("customize.reInterventionSettings"),{open:n,modalProps:a}=(0,o.useModalOpen)();return l.default.createElement(l.default.Fragment,null,l.default.createElement(o.PageSection,{label:l.default.createElement(l.default.Fragment,null,t("label"),"  ",l.default.createElement(o.Tag,{color:"purple"},e("new"))),footer:l.default.createElement(d,{showFeatureComparison:n}),paddingTop:40},l.default.createElement(u.default,{showFeatureComparison:n})),l.default.createElement(i.default,{origin:"unlimitedReInterventions",...a}))};const l=a(n(6540)),r=n(2117),o=n(2034),i=a(n(2538)),u=a(n(4059)),c=n(3003),s=n(2389);function d(e){const{t}=(0,r.useTranslation)("customize.reInterventionSettings");return!(0,c.useFeature)("unlimitedReIntervention")&&l.default.createElement(s.Trans,{t,i18nKey:"proUnlimited",components:[l.default.createElement(o.Anchor,{onClick:e.showFeatureComparison,href:window.location.hash})]})}},8071:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const u=o(n(6540)),c=i(n(1479)),s=n(7437),d=n(2034),f=n(5103),m=n(7848),p=n(1004),h=n(9026),g=c.default.div`
	position: relative;
	height: ${m.BAR_SIZE}px;
	background-color: rgba(251, 54, 64, 0.1);
	width: 100%;
	border-radius: ${m.BAR_SIZE/2}px;
`,b=c.default.div`
	position: absolute;
	top: 0;
	left: ${m.BAR_SIZE/2}px;
	bottom: 0;
	right: ${m.BAR_SIZE/2}px;

	& + .hover-tooltip {
		display: none;
	}

	&:hover + .hover-tooltip {
		display: block;
	}
`,v=c.default.div`
	position: absolute;
	top: ${m.BAR_SIZE/2-m.MARKER_SIZE/2}px;
	width: ${m.MARKER_SIZE}px;
	height: ${m.MARKER_SIZE}px;
	left: calc(100% / ${m.NO_TIME_MARKERS-1} * ${({index:e})=>e});
	transform: translateX(-50%);

	background-color: ${({theme:e})=>e.colors.tint.red};
	opacity: 0.4;
	border-radius: ${m.MARKER_SIZE/2}px;
`,y=c.default.div`
	position: absolute;
	top: ${m.BAR_SIZE/2-m.MARKER_SIZE/2}px;
	height: ${m.MARKER_SIZE}px;

	--color: ${({theme:e})=>e.colors.tint.red};
	background-color: var(--color);

	${({active:e})=>e&&s.css`
			--color: #e00410;
		`};

	/* Add caps */
	&:before,
	&:after {
		content: '';
		position: absolute;
		top: 0;
		height: ${m.MARKER_SIZE}px;
		width: ${m.MARKER_SIZE}px;
		background-color: var(--color);
		border-radius: ${m.MARKER_SIZE/2}px;
		cursor: ${({disabled:e})=>e?"default":"col-resize"};
	}

	&:before {
		left: -${m.MARKER_SIZE/2}px;
		border-top-right-radius: 0;
		border-bottom-right-radius: 0;
	}

	&:after {
		right: -${m.MARKER_SIZE/2}px;
		border-top-left-radius: 0;
		border-bottom-left-radius: 0;
	}
`,E=(0,c.default)(d.Paragraph.Small)`
	position: absolute;
	top: 50%;
	flex-shrink: 0;
	transform: translateY(-50%);
	background-color: ${({theme:e})=>e.colors.background.absolute};
	padding: 0 4px;
	font-size: 0.85rem;
	border-radius: 6px;
	border: ${({theme:e})=>e.hairlineBorder};
	color: ${({theme:e})=>e.colors.text.primary};
	transition: opacity 0.2s;
	white-space: nowrap;

	&.hover-tooltip {
		transform: translateY(-100%) translateX(-50%);
		padding: 3px 7px;
		font-size: 0.925rem;
		border-radius: 10px;

		&::after {
			content: '';
			position: absolute;
			top: calc(100% - 5px);
			left: calc(50% - ${Math.sqrt(50)}px);
			width: 10px;
			height: 10px;
			transform: rotate(45deg);
			background-color: ${({theme:e})=>e.colors.background.absolute};
			border: ${({theme:e})=>e.hairlineBorder};
			border-top: 0;
			border-left: 0;
			border-bottom-right-radius: 2px;
		}
	}
`;function _(){const e=(0,u.useRef)(null),[t,n]=(0,u.useState)(null);(0,f.useEventListener)("mousemove",(t=>{if(!e.current||!e.current.parentElement)return;const a=e.current.parentElement.getBoundingClientRect();n(t.clientX-a.left)}));const{hoverLabel:a,isMouseDown:l}=(0,u.useContext)(h.SchedulePickerContext);return u.default.createElement(E,{ref:e,style:{left:t??void 0,top:-(m.BAR_SIZE-m.MARKER_SIZE)/4,opacity:l?0:1},className:"hover-tooltip"},a)}const x=(0,u.forwardRef)(((e,t)=>{const{blocksByDay:n,preferredCursor:a,disabled:l}=(0,u.useContext)(h.SchedulePickerContext),r=n[e.dayIndex];return u.default.createElement(g,{ref:t,style:{cursor:l?"default":a??"pointer"}},u.default.createElement(b,null,Array.from({length:m.NO_TIME_MARKERS},((e,t)=>u.default.createElement(v,{key:t,index:t}))),r.map(((e,t)=>u.default.createElement(y,{key:t,active:e.active,style:{left:e.startHour/24*100+"%",width:(e.endHour-e.startHour)/24*100+"%"},disabled:l}))),r.map(((e,t)=>{const n=()=>u.default.createElement(E,{style:{right:`calc(${100*(1-e.startHour/24)}% + ${m.MARKER_SIZE}px)`}},(0,p.formatTime)(e.startHour)),a=()=>u.default.createElement(E,{style:{left:`calc(${e.endHour/24*100}% + ${m.MARKER_SIZE}px)`}},(0,p.formatTime)(e.endHour));switch(e.tooltip){case"start":return u.default.createElement(n,{key:t});case"end":return u.default.createElement(a,{key:t});case"both":return u.default.createElement(u.Fragment,{key:t},u.default.createElement(n,null),u.default.createElement(a,null));default:return null}}))),!l&&u.default.createElement(_,null))}));t.default=x},8212:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const{t}=(0,f.useTranslation)("customize.interventionSettings"),{t:n}=(0,f.useTranslation)("common"),a=(0,p.useFeature)("alternateInterventionTypes"),{value:l,setValue:r,save:o,loading:i}=(0,g.useInterventionSettings)();(0,p.useAutosave)(o,i);const{showAlert:c}=(0,m.useAlert)(),s=(0,u.useCallback)((o=>{if(!a&&!b.FREE_INTERVENTION_TYPES.includes(o)){const a=C(b.FREE_INTERVENTION_TYPES.map((e=>t(`${e}.title`))));return void c({title:t("freeInterventionTypesOnly.title",{allowedInterventions:a}),message:t("freeInterventionTypesOnly.message",{allowedInterventions:a,count:b.FREE_INTERVENTION_TYPES.length}),actions:[(0,m.dismissAction)(n("dismiss")),{label:n("learnMore"),onClick:e.showFeatureComparison}]})}const i=d.default.sortBy(d.default.uniq([...l.types,o]));r({...l,types:i})}),[l,r]),h=(0,u.useCallback)((e=>{const a=l.types.filter((t=>t!==e));0===a.length&&c({title:t("defaultInterventionTypeAlert.title"),message:t("defaultInterventionTypeAlert.message",{defaultInterventionTitle:t(`${b.DEFAULT_INTERVENTION_TYPE}.title`)}),actions:[(0,m.dismissAction)(n("ok"))]}),r({...l,types:a})}),[l,r]);return u.default.createElement(E,null,b.ALL_INTERVENTION_TYPES.map((e=>u.default.createElement(M,{key:e,type:e,selected:l?.types.includes(e),onAdd:()=>s(e),onRemove:()=>h(e),onUpdate:e=>o({...l,...e})}))))};const u=o(n(6540)),c=i(n(1479)),s=n(7437),d=i(n(2543)),f=n(2117),m=n(2034),p=n(3003),h=n(6868),g=n(9839),b=n(5333),v=n(2320),y=n(3052),E=(0,c.default)(m.Card)`
	padding: 0;
`,_=c.default.div`
	display: flex;
	flex-direction: row;
	gap: 30px;
	padding: 30px;

	&:not(:last-child) {
		border-bottom: ${e=>e.theme.transparentHairlineBorder};
	}
`,x=c.default.div`
	padding: ${e=>e.theme.spaces.minimal};
`,w=c.default.div`
	display: flex;
	flex-direction: column;
	justify-content: center;
	gap: 8px;
`,O=c.default.div`
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	align-items: flex-end;
	gap: ${e=>e.theme.spaces.standard};
	width: 100px;
	flex-shrink: 0;
`,S=c.default.div`
	cursor: pointer;
	outline: 0px solid ${e=>e.theme.colors.tint.purple};
	transition: 0.1s linear outline;
	border-radius: 50%;

	&:hover {
		outline: 2px solid ${e=>e.theme.colors.tint.purple};
	}
`,k={basicBreath:h.BasicBreathInterventionIllustration,minimalBreath:h.MinimalBreathInterventionIllustration,typeRandomText:h.TypeRandomTextInterventionIllustration};function M(e){const{t}=(0,f.useTranslation)("customize.interventionSettings"),n=(0,s.useTheme)(),a=k[e.type],l=v.InterventionComponent[e.type],[r,o]=(0,u.useState)(!1),[i,c]=(0,u.useState)({}),d=(0,u.useCallback)((()=>{c({}),o(!1)}),[o]),{open:p,modalProps:h}=(0,m.useModalOpen)(),b=t(`${e.type}.title`);return u.default.createElement(_,null,u.default.createElement(x,null,u.default.createElement(a,{selected:e.selected})),u.default.createElement(w,null,u.default.createElement(m.Heading.Regular,null,b),u.default.createElement(m.Paragraph.Small,null,t(`${e.type}.description`))),u.default.createElement(O,null,u.default.createElement(S,{onClick:()=>o(!0)},u.default.createElement(m.Icon,{name:"Play",size:43,color:n.colors.tint.purple})),u.default.createElement(m.Button.Tertiary,{onClick:e.selected?p:e.onAdd},t(e.selected?"modifyIntervention":"addIntervention"))),u.default.createElement(g.InterventionSettingsModal,{type:e.type,onShowPreview:e=>{c(e),o(!0)},onRemove:()=>{e.onRemove(),h.onClose()},onUpdate:t=>{e.onUpdate(t),h.onClose()},...h,open:!r&&h.open}),r&&u.default.createElement(y.InterventionContext.Provider,{value:{website:{name:"one sec",host:"not-a-host.one-sec"}}},u.default.createElement(l,{onContinue:d,onPrevent:d,forDemo:!0,settingsOverride:i})))}const C=e=>0===e.length?"":1===e.length?e[0]:`${e.slice(0,-1).join(", ")} & ${e.slice(-1)[0]}`},8880:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const e=(0,p.useRouterModal)(),{value:t,loading:n,save:a}=(0,f.useBlockSchedules)(),{value:l,loading:r,save:o}=(0,c.useBlockSessions)(),i=n||r,h=(0,u.useCallback)((async n=>{const r={name:n.name,icon:n.icon,blockedHosts:n.blockedHosts,allowLeavingEarly:n.allowLeavingEarly};if(n.recurring){if(!t)return;const e={id:(0,s.v4)(),...r,schedule:n.schedule};await a([...t,e])}else{if(!l)return;const e={id:(0,s.v4)(),...r,startAt:(0,d.default)().unix(),endAt:n.duration?(0,d.default)().add(n.duration,"seconds").unix():void 0,duration:n.duration,active:!0};await o([...l,e])}e.onClose()}),[t,a,l,o,e.onClose]);return u.default.createElement(m.default,{...e,onSubmit:h,canSubmit:!i})};const u=o(n(6540)),c=n(6743),s=n(182),d=i(n(4353)),f=n(6743),m=i(n(7032)),p=n(4128)},8938:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.DurationButton=function(e){const{t}=(0,f.useTranslation)("block.editModal.scheduleField"),n=(0,d.useFormatDurationWithUnit)(),[a,l]=e.seconds?n(e.seconds):["",""];return u.default.createElement(m.Clockface,{selected:e.selected,onClick:e.disabled?void 0:e.onClick,disabled:e.disabled},e.noLimit?u.default.createElement(g,{style:{whiteSpace:"pre-wrap"}},t("noLimit")):u.default.createElement(u.default.Fragment,null,u.default.createElement(b,null),u.default.createElement(h,null,a),u.default.createElement(g,null,l)))};const u=o(n(6540)),c=i(n(1479)),s=n(2034),d=n(515),f=n(2117),m=n(4158),p=c.default.svg`
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	z-index: -1;
	opacity: 0.5;
	transition: opacity 0.1s linear;

	line {
		stroke: ${e=>e.theme.colors.text.tertiary};
		stroke-width: 2px;
		stroke-linecap: round;
	}
`,h=(0,c.default)(s.Label.Regular)`
	color: ${e=>e.theme.colors.text.primary};
	text-align: center;
	white-space: nowrap;
`,g=(0,c.default)(s.Label.Small)`
	color: ${e=>e.theme.colors.tint.purple};
	text-align: center;
	white-space: nowrap;
`;function b(){const e=(0,u.useMemo)((()=>{const e=m.CLOCKFACE_RADIUS-2;return[...Array(16)].map(((t,n)=>{const a=n%2==0?5.5:2.5,l=360*n/16*Math.PI/180;return{x1:m.CLOCKFACE_RADIUS+Math.cos(l)*e,y1:m.CLOCKFACE_RADIUS+Math.sin(l)*e,x2:m.CLOCKFACE_RADIUS+Math.cos(l)*(e-a),y2:m.CLOCKFACE_RADIUS+Math.sin(l)*(e-a)}}))}),[]);return u.default.createElement(p,null,e.map(((e,t)=>u.default.createElement("line",{key:t,...e}))))}},9026:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.SchedulePickerContext=void 0,t.default=function(e){const{t:n}=(0,m.useTranslation)("interface","schedule-picker"),a=(0,u.useRef)(null),{setTrackRef:l,timeForOffset:r,blocksForSelection:o,handleSizeTime:i}=(0,f.default)(e.days),p=(0,u.useRef)(null),h=(0,u.useRef)(null),g=(0,u.useRef)(null),b=(0,u.useRef)(null),v=(0,u.useRef)([]),y=(0,u.useRef)([]),[E,_]=(0,u.useState)(!1),[x,w]=(0,u.useState)(null),[O,S]=(0,u.useState)(n("hints.create")),[k,M]=(0,u.useState)(void 0),[C,P]=(0,u.useState)(Array.from({length:7},(()=>[])));function j(e){if(!a.current)return{x:0,y:0};const t=a.current.getBoundingClientRect();return{x:e.clientX-t.left,y:e.clientY-t.top}}function I(e,t){const n=y.current.findIndex((n=>n.day===e&&n.startHour<=t&&n.endHour>=t)),a=-1===n?v.current.findIndex((n=>n.day===e&&n.startHour<=t&&n.endHour>=t)):-1;let l=s.SchedulePickerAction.MOVE;const r=n>-1?y.current[n]:a>-1?v.current[a]:null;return r&&(Math.abs(r.startHour-t)<=i?l=s.SchedulePickerAction.RESIZE_LEFT:Math.abs(r.endHour-t)<=i&&(l=s.SchedulePickerAction.RESIZE_RIGHT)),{blockIndex:-1===n?null:n,selectionIndex:-1===a?null:a,atBlock:!(-1===n&&-1===a),action:l}}function R(){p.current=null,h.current=null,g.current=null,b.current=null}const T=(0,u.useCallback)((()=>{h.current||(h.current=p.current);const{time:e}=r(h.current),{time:t}=r(g.current),n=t-e,a=v.current.map((e=>n>0?24-e.endHour:-e.startHour)),l=n>0?Math.min(n,...a):Math.max(n,...a);v.current=v.current.map((e=>({...e,startHour:e.startHour+l,endHour:e.endHour+l}))),h.current=g.current}),[r]),$=(0,u.useCallback)((e=>{const{time:t}=r(g.current);v.current=v.current.map((n=>{const a=e?Math.min(t,n.endHour-d.MIN_BLOCK_DURATION):n.startHour,l=e?n.endHour:Math.max(t,n.startHour+d.MIN_BLOCK_DURATION);return{...n,startHour:a,endHour:l}}))}),[r]);function A(t){switch(void 0===t||e.disabled||(b.current=t),b.current){case s.SchedulePickerAction.CREATE:p.current&&g.current&&(v.current=o(p.current,g.current));break;case s.SchedulePickerAction.MOVE:T();break;case s.SchedulePickerAction.RESIZE_LEFT:case s.SchedulePickerAction.RESIZE_RIGHT:$(b.current===s.SchedulePickerAction.RESIZE_LEFT)}}function D(t){e.disabled?M(void 0):M(t??(()=>{switch(b.current){case s.SchedulePickerAction.MOVE:return"grabbing";case s.SchedulePickerAction.CREATE:case s.SchedulePickerAction.RESIZE_LEFT:case s.SchedulePickerAction.RESIZE_RIGHT:return"col-resize";default:return}})())}function B(e){const{day:t,time:a}=r(e),{atBlock:l,action:o}=I(t,a);w(l?o===s.SchedulePickerAction.MOVE?n("hoverLabels.block"):n("hoverLabels.handle"):(0,s.formatTime)(a)),D(l&&o===s.SchedulePickerAction.MOVE?"grab":void 0)}function F(){if(v.current){const e=v.current.map((e=>({...e,tooltip:void 0})));y.current=(0,s.mergeBlocks)([...y.current,...e]),v.current=[]}}function H(){F(),R()}function L(){P((()=>{const e=Array.from({length:7},(()=>[]));for(const t of y.current)e[t.day].push({...t,active:!1});if(v.current)for(const t of v.current)e[t.day].push({...t,active:!0});return e})),D(),e.disabled?S(""):0!==y.current.length||0!==v.current.length&&b.current!==s.SchedulePickerAction.CREATE?0===v.current.length||1===v.current.length&&p.current&&g.current&&(0,s.pointEquals)(p.current,g.current)?S(n("hints.idle")):S(n("hints.selected")):S(n("hints.create"))}return(0,c.useEventListener)("mousedown",(t=>{_(!0);const n=j(t),{day:l,time:o,inTrackBounds:i}=r(n),u=a.current?.contains(t.target);if(i&&u){const{atBlock:a,blockIndex:r,action:i}=I(l,o);if(p.current=n,g.current=n,a){null===r||t.shiftKey||F();const n=t.shiftKey?r:I(l,o).blockIndex;null!==n&&function(t){if(e.disabled)return;const n=y.current.splice(t,1)[0];v.current=[...v.current,{...n,tooltip:"both"}]}(n),A(i)}else 0===v.current.length?A(s.SchedulePickerAction.CREATE):H()}else H();L()})),(0,c.useEventListener)("mousemove",(e=>{const t=j(e);E?(g.current=t,A(),L()):B(t)})),(0,c.useEventListener)("mouseup",(e=>{_(!1);const t=j(e);switch(g.current=t,A(),b.current){case s.SchedulePickerAction.CREATE:H();break;case s.SchedulePickerAction.MOVE:p.current&&g.current&&(0,s.pointEquals)(p.current,g.current)&&!e.shiftKey&&(1===v.current.length?v.current=[]:F()),R();break;default:R()}B(t),L()})),(0,c.useEventListener)("keydown",(e=>{"Escape"===e.key?(H(),L()):"Backspace"===e.key&&(v.current=[],R(),L())})),(0,u.useEffect)((()=>{e.initialBlocks&&(y.current=e.initialBlocks,L())}),[]),u.default.createElement(t.SchedulePickerContext.Provider,{value:{setTrackRef:l,containerRef:a,blocksByDay:C,hoverLabel:x,clearBlocks:function(){if(e.disabled)return;y.current=[],L()},preferredCursor:k,isMouseDown:E,hint:O,disabled:e.disabled}},e.children)};const u=o(n(6540)),c=n(5103),s=n(1004),d=n(7848),f=i(n(6632)),m=n(2117);t.SchedulePickerContext=(0,u.createContext)({setTrackRef:()=>{},containerRef:null,blocksByDay:[],hoverLabel:"",clearBlocks:()=>{},isMouseDown:!1,hint:"",disabled:!1})},9171:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(){const e=(0,u.useMemo)((()=>Array.from({length:d.NO_TIME_MARKERS},((e,t)=>(0,f.formatTime)(24*t/(d.NO_TIME_MARKERS-1))))),[]);return u.default.createElement(m,null,e.map(((e,t)=>u.default.createElement(p,{key:t},e))))};const u=o(n(6540)),c=i(n(1479)),s=n(2034),d=n(7848),f=n(1004),m=c.default.div`
	display: flex;
	flex-direction: row;
	padding: 0 ${d.BAR_SIZE/2}px;
`,p=(0,c.default)(s.Label.Small)`
	flex: 2;
	white-space: nowrap;
	text-align: center;

	&:first-child {
		flex: 1;
		text-align: left;
		transform: translateX(-${d.BAR_SIZE/2}px);
	}

	&:last-child {
		flex: 1;
		text-align: right;
		transform: translateX(${d.BAR_SIZE/2}px);
	}
`},9455:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const{onRemove:t,onConfirmSave:n,isRelaxed:a,onSave:l,blockScheduleId:r,...o}=e,{open:i,onClose:b,setVisible:v}=(0,c.useRouterModal)(),y=(0,d.useConfirm)(),{t:E}=(0,f.useTranslation)("block.editModal"),_=(0,g.useBlockName)(),[x,w]=(0,u.useState)(!1),O=(0,u.useCallback)((async()=>{o.isActive?await y(E("remove.alert.title"),E("remove.alert.message",{blockName:_({blockScheduleId:r,name:o.name})}),E("remove.alert.confirm"))&&(v(!1),w(!0)):t()}),[y,E,t]),[S,k]=(0,u.useState)(null),M=(0,u.useCallback)((async e=>{await l(e),b()}),[l,b]),C=(0,u.useCallback)((async e=>{n&&!await n(e)||(o.isActive&&a(e)?await y(E("relax.alert.title"),E("relax.alert.message",{blockName:_({blockScheduleId:r,name:e.name})}),E("relax.alert.confirm"))&&(v(!1),k(e)):await M(e))}),[a,o.isActive,y,E,M]),P=(0,p.useRandomIntervention)(S),j=h.InterventionComponent[P],I=S||x;return u.default.createElement(u.default.Fragment,null,I&&u.default.createElement(m.InterventionContext.Provider,{value:{activeBlockSession:{blockSession:{name:o.name,...S||{},blockScheduleId:r},goal:x?"remove":"relax"}}},u.default.createElement(j,{key:S?JSON.stringify(S):x&&"remove",onContinue:()=>{S?M(S):t(),k(null),w(!1)},inactive:!I,onPrevent:()=>{k(null),w(!1),v(!0)}})),u.default.createElement(s.default,{open:i,onClose:b,onSubmit:C,isUpdate:!0,...o,onRemove:O}))};const u=o(n(6540)),c=n(4128),s=i(n(7032)),d=n(600),f=n(2117),m=n(3052),p=n(2320),h=n(2320),g=n(4487)},9700:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.defaultDuration=void 0,t.DurationInput=function(e){const[t,n]=(0,u.useState)(!m.includes(e.value)),a=(0,u.useCallback)((t=>{e.onChange(t),n(!1)}),[e.onChange,n]),l=(0,u.useCallback)((()=>{t||e.onChange(p),n(!0)}),[e.onChange,n,t]);return u.default.createElement(f,null,m.map(((n,l)=>u.default.createElement(d.DurationButton,{key:l,seconds:n,noLimit:null===n,selected:e.value===n&&!t,onClick:()=>a(n),disabled:e.disabled}))),u.default.createElement(s.CustomDurationInput,{onClick:l,selected:t,value:(t?e.value:p)/60,onChange:t=>e.onChange(60*t),disabled:e.disabled}))};const u=o(n(6540)),c=i(n(1479)),s=n(3807),d=n(8938),f=c.default.div`
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 15px;
`,m=[1500,3600,null];t.defaultDuration=m[0];const p=1800},9827:function(e,t,n){var a,l=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var l=Object.getOwnPropertyDescriptor(t,n);l&&!("get"in l?!t.__esModule:l.writable||l.configurable)||(l={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,l)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),o=this&&this.__importStar||(a=function(e){return a=Object.getOwnPropertyNames||function(e){var t=[];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[t.length]=n);return t},a(e)},function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n=a(e),o=0;o<n.length;o++)"default"!==n[o]&&l(t,e,n[o]);return r(t,e),t}),i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.default=function(e){const t=(0,u.useMemo)((()=>Array.from({length:7},((e,t)=>(0,g.formatDay)(t)))),[]);return u.default.createElement(h.default,{days:t,initialBlocks:e.initialBlocks,disabled:e.disabled},u.default.createElement(_,{days:t,onChange:e.onChange}))},t.useFormatSchedule=function(){const e=(0,g.useFormatBlocks)();return t=>s.default.upperFirst(e(t))};const u=o(n(6540)),c=i(n(1479)),s=i(n(2543)),d=n(2034),f=n(2117),m=i(n(9171)),p=i(n(8071)),h=o(n(9026)),g=n(1004),b=c.default.div`
	position: relative;
	display: grid;
	grid-template-rows: repeat(7, 1fr);
	grid-template-columns: min-content 1fr;
	row-gap: 8px;
	column-gap: 15px;
	align-items: center;
	width: 100%;
	user-select: none;
`,v=c.default.div`
	display: flex;
	flex-direction: row;
	justify-content: space-between;
	gap: ${({theme:e})=>e.spaces.standard};
	margin-top: ${({theme:e})=>e.spaces.minimal};
	min-width: 0;
`,y=(0,c.default)(d.Paragraph.Small)`
	color: ${({theme:e})=>e.colors.text.tertiary};
	opacity: 0.7;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
`,E=(0,c.default)(d.Button.Tertiary)`
	flex-shrink: 0;
	background-color: ${e=>e.theme.colors.background.main};
`;function _(e){const{t}=(0,f.useTranslation)("interface","schedule-picker"),{setTrackRef:n,containerRef:a,preferredCursor:l,clearBlocks:r,hint:o,blocksByDay:i,isMouseDown:c,disabled:s}=(0,u.useContext)(h.SchedulePickerContext);(0,u.useEffect)((()=>{document.body.style.cursor=l??"unset"}),[l]);const g=(0,u.useMemo)((()=>i.every((e=>0===e.length))),[i]);return(0,u.useEffect)((()=>{e.onChange&&!c&&e.onChange(i.flat().map((e=>({day:e.day,startHour:e.startHour,endHour:e.endHour}))))}),[i,c]),u.default.createElement(b,{ref:a,style:{cursor:l}},u.default.createElement("div",null),u.default.createElement(m.default,null),e.days.map(((e,t)=>u.default.createElement(u.Fragment,{key:t},u.default.createElement(d.Label.Small,null,e),u.default.createElement(p.default,{ref:e=>!!e&&n(e,t),dayIndex:t})))),u.default.createElement("div",null),!s&&u.default.createElement(v,null,u.default.createElement(y,null,o),u.default.createElement(E,{onClick:r,small:!0,disabled:g},t("clearAll"))))}}},l={};function r(e){var t=l[e];if(void 0!==t)return t.exports;var n=l[e]={id:e,loaded:!1,exports:{}};return a[e].call(n.exports,n,n.exports,r),n.loaded=!0,n.exports}r.m=a,r.amdO={},e=[],r.O=(t,n,a,l)=>{if(!n){var o=1/0;for(s=0;s<e.length;s++){for(var[n,a,l]=e[s],i=!0,u=0;u<n.length;u++)(!1&l||o>=l)&&Object.keys(r.O).every((e=>r.O[e](n[u])))?n.splice(u--,1):(i=!1,l<o&&(o=l));if(i){e.splice(s--,1);var c=a();void 0!==c&&(t=c)}}return t}l=l||0;for(var s=e.length;s>0&&e[s-1][2]>l;s--)e[s]=e[s-1];e[s]=[n,a,l]},r.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return r.d(t,{a:t}),t},n=Object.getPrototypeOf?e=>Object.getPrototypeOf(e):e=>e.__proto__,r.t=function(e,a){if(1&a&&(e=this(e)),8&a)return e;if("object"==typeof e&&e){if(4&a&&e.__esModule)return e;if(16&a&&"function"==typeof e.then)return e}var l=Object.create(null);r.r(l);var o={};t=t||[null,n({}),n([]),n(n)];for(var i=2&a&&e;"object"==typeof i&&!~t.indexOf(i);i=n(i))Object.getOwnPropertyNames(i).forEach((t=>o[t]=()=>e[t]));return o.default=()=>e,r.d(l,o),l},r.d=(e,t)=>{for(var n in t)r.o(t,n)&&!r.o(e,n)&&Object.defineProperty(e,n,{enumerable:!0,get:t[n]})},r.g=function(){if("object"==typeof globalThis)return globalThis;try{return this||new Function("return this")()}catch(e){if("object"==typeof window)return window}}(),r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),r.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},r.nmd=e=>(e.paths=[],e.children||(e.children=[]),e),r.j=945,(()=>{var e={945:0};r.O.j=t=>0===e[t];var t=(t,n)=>{var a,l,[o,i,u]=n,c=0;if(o.some((t=>0!==e[t]))){for(a in i)r.o(i,a)&&(r.m[a]=i[a]);if(u)var s=u(r)}for(t&&t(n);c<o.length;c++)l=o[c],r.o(e,l)&&e[l]&&e[l][0](),e[l]=0;return r.O(s)},n=self.webpackChunkone_sec_browser=self.webpackChunkone_sec_browser||[];n.forEach(t.bind(null,0)),n.push=t.bind(null,n.push.bind(n))})();var o=r.O(void 0,[121],(()=>r(3900)));o=r.O(o)})();