import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Dl6wxFMh.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{t as i}from"./dist-BKsWiMH9.js";import{t as a}from"./classnames-CNnCuON2.js";import{n as o,t as s}from"./error-solid-3m8Volnl.js";import{n as c,r as l}from"./PortalRoot-C1IqJU9M.js";import{n as u,t as d}from"./check-DdWMfJU2.js";import{n as f,t as p}from"./chevron-down-HxnC5NKS.js";import{n as m,t as h}from"./settings-CBYps5rm.js";import{n as g,t as _}from"./user-profile-2nbDGeNQ.js";import{a as v,c as y,l as b,m as x,o as S,s as C}from"./useDeferredSubMenuOpen-DTSsrJPp.js";import{n as w,t as T}from"./FloatingMenu-Cj6YX7tR.js";import{i as E,n as D,r as ee,t as O}from"./MenuItem-CAS607VC.js";import{n as k,t as A}from"./Menu-C37Slpua.js";var j,M,N,te,ne,re,ie,ae,oe,P;function se(){return(se=t((()=>{j=`_container_1dsjc_8`,M=`_disabled_1dsjc_17`,N=`_chevron_1dsjc_38`,te=`_placeholder_1dsjc_62`,ne=`_content_1dsjc_73`,re=`_seamless_1dsjc_129`,ie=`_open_1dsjc_45`,ae=`_help_1dsjc_154`,oe=`_error_1dsjc_159`,P={container:j,disabled:M,"trigger-button":`_trigger-button_1dsjc_22`,chevron:N,"open-trigger":`_open-trigger_1dsjc_45`,placeholder:te,"disabled-trigger":`_disabled-trigger_1dsjc_66`,content:ne,seamless:re,open:ie,help:ae,error:oe}})))()}var F,I,L,R;function ce(){return(ce=t((()=>{F=e(n(),1),x(),w(),E(),c(),I=r(),L=({onSelect:e,disabled:t,children:n})=>(0,I.jsx)(y,{onSelect:e??void 0,disabled:t,asChild:!0,children:n}),R=({title:e,open:t,onOpenChange:n,anchor:r,triggerRef:i,id:a,children:o})=>{let s=l(),c=(0,F.useRef)(null),u=(0,F.useMemo)(()=>({current:{getBoundingClientRect:r}}),[r]),d=(0,F.useCallback)(e=>{i?.current?.contains(e.target)&&e.preventDefault()},[i]),f=(0,F.useCallback)(e=>e.preventDefault(),[]),p=(0,F.useCallback)(e=>{let t=getComputedStyle(e.currentTarget).direction===`rtl`;e.key===(t?`ArrowRight`:`ArrowLeft`)&&(e.preventDefault(),e.stopPropagation(),n(!1))},[n]),m=(0,F.useMemo)(()=>({MenuItemWrapper:L,SubMenuWrapper:null,onOpenChange:n,contentRef:c}),[n]);return(0,I.jsxs)(v,{open:t,onOpenChange:n,modal:!1,children:[(0,I.jsx)(S,{virtualRef:u}),(0,I.jsx)(b,{container:s,children:(0,I.jsx)(C,{asChild:!0,side:`right`,align:`start`,sideOffset:4,alignOffset:-20,onInteractOutside:d,onFocusOutside:f,onKeyDown:p,children:(0,I.jsx)(T,{ref:c,id:a,title:e,showTitle:!1,children:(0,I.jsx)(ee.Provider,{value:m,children:o})})})})]})};try{R.displayName=`AnchoredMenu`,R.__docgenInfo={description:`A menu that is opened by setting \`open\`, and positioned against any element
or rectangle rather than a trigger. It looks like a submenu but only opens and
closes on mouse click rather than in response to hover or other mouse movement
as a regular submenu would. It's purpose is for things that live inside menus
but open popups that would look out-of-place and awkward when positioned over
the menu.

It is placed to the right of the anchor, level with its top.

The caller is responsible for the element that opens the menu, including
its aria-haspopup, aria-expanded and aria-controls attributes.`,displayName:`AnchoredMenu`,filePath:`/home/runner/work/compound-web/compound-web/src/components/Menu/AnchoredMenu.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`}],description:`The menu's accessible name. It is not displayed.`,name:`title`,parent:{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`},required:!0,tags:{},type:{name:`string`}},open:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`}],description:`Whether the menu is open.`,name:`open`,parent:{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`},required:!0,tags:{},type:{name:`boolean`}},onOpenChange:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`}],description:`Event handler called when the open state of the menu changes.`,name:`onOpenChange`,parent:{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`},required:!0,tags:{},type:{name:`(open: boolean) => void`}},anchor:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`}],description:`Returns the rectangle, in viewport coordinates, that the menu is
positioned against. Called every time the menu's position is updated (on
open, scroll and resize).`,name:`anchor`,parent:{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`},required:!0,tags:{},type:{name:`() => DOMRect`}},triggerRef:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`}],description:`The element that opens and closes the menu. Pointer and focus events on
it are not treated as outside the menu, so that clicking it while the
menu is open leaves the closing to its own click handler, rather than the
menu closing on pointer down and the click then opening it again.`,name:`triggerRef`,parent:{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`},required:!1,tags:{},type:{name:`RefObject<HTMLElement | null>`}},id:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`}],description:`The id of the menu element, for use with aria-controls.`,name:`id`,parent:{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`},required:!1,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`}],description:`The menu contents (typically MenuItem elements).`,name:`children`,parent:{fileName:`compound-web/src/components/Menu/AnchoredMenu.tsx`,name:`AnchoredMenuProps`},required:!0,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}function z({variant:e=`listbox`,menuTitle:t,...n}){return e===`menu`?(0,W.jsx)(ue,{menuTitle:t,...n}):(0,W.jsx)(le,{...n})}function le({className:e,label:t,helpLabel:n,onValueChange:r,error:i,value:a,defaultValue:o,values:s,renderItem:c,trigger:l,ref:u,disabled:d=!1,...f}){let[p,m]=B(a,o,r),[h,g,_]=de(),{listRef:v,onComboboxKeyDown:y,onOptionKeyDown:b}=fe(h,g,m),x=(0,H.useRef)(null);(0,H.useEffect)(()=>{p!==null&&x.current?.focus()},[p]);let S=(0,U.default)(P.content,{[P.open]:h,[P.seamless]:!l}),C=(0,H.useId)(),w=(0,H.useId)(),T=e=>{x.current=e,typeof u==`function`?u(e):u&&(u.current=e)},E={role:`combobox`,"aria-haspopup":`listbox`,"aria-controls":w,"aria-expanded":h,onClick:(0,H.useCallback)(()=>{d||g(e=>!e)},[g,d]),onKeyDown:y};return t&&(E[`aria-labelledby`]=C),(0,W.jsx)(V,{containerRef:_,className:e,label:t,labelId:C,helpLabel:n,error:i,disabled:d,open:h,value:p,renderItem:c,trigger:l,triggerProps:E,buttonRef:T,buttonProps:f,children:(0,W.jsx)(`div`,{className:S,children:(0,W.jsx)(`ul`,{ref:v,id:w,role:`listbox`,className:P.content,children:s.map(e=>(0,W.jsx)(pe,{isDisplayed:h,isSelected:p===e,onClick:()=>{g(!1),m(e)},onKeyDown:t=>b(t,e),children:c(e)},e))})})})}function ue({className:e,label:t,helpLabel:n,onValueChange:r,error:i,value:a,defaultValue:o,values:s,renderItem:c,trigger:l,ref:u,disabled:d=!1,menuTitle:f,...p}){let[m,h]=B(a,o,r),[g,_]=(0,H.useState)(!1),v=(0,H.useContext)(ee);if(!v)throw Error(`Dropdown with variant="menu" must be rendered inside a Menu or ContextMenu`);let y=(0,H.useId)(),b=(0,H.useId)(),x=(0,H.useRef)(null),S=(0,H.useCallback)(e=>{x.current=e,typeof u==`function`?u(e):u&&(u.current=e)},[u]),C=(0,H.useCallback)(()=>{let e=x.current?.getBoundingClientRect()??new DOMRect,t=v.contentRef?.current?.getBoundingClientRect();return t?new DOMRect(t.x,e.y,t.width,e.height):e},[v]),w=(0,H.useCallback)(()=>{d||_(e=>!e)},[d]),T=(0,H.useCallback)(e=>{if(d)return;let t=getComputedStyle(e.currentTarget).direction===`rtl`;e.key===(t?`ArrowLeft`:`ArrowRight`)&&(e.preventDefault(),_(!0))},[d]),E=v.MenuItemWrapper,D=(0,H.useCallback)(e=>E?(0,W.jsx)(E,{onSelect:e=>e.preventDefault(),disabled:d,children:e}):e,[E,d]),k=s.map(e=>(0,W.jsx)(O,{label:c(e),onSelect:()=>h(e),hideChevron:!0},e));if(v.MenuItemWrapper==null)return(0,W.jsx)(`div`,{role:`group`,"aria-label":f??t??void 0,children:k});let A={"aria-haspopup":`menu`,"aria-controls":g?b:void 0,"aria-expanded":g,onClick:w,onKeyDown:T,ref:S};return t&&(A[`aria-labelledby`]=y),(0,W.jsx)(V,{className:e,label:t,labelId:y,helpLabel:n,error:i,disabled:d,open:g,value:m,renderItem:c,trigger:l,triggerProps:A,wrapTrigger:D,buttonRef:S,buttonProps:{type:`button`,...p},children:(0,W.jsx)(R,{id:b,title:f??t??``,open:g,onOpenChange:_,anchor:C,triggerRef:x,children:k})})}function B(e,t,n){let[r,i]=(0,H.useState)(t);return[e??r??null,(0,H.useCallback)(e=>{i(e),n?.(e)},[n])]}function V({containerRef:e,className:t,label:n,labelId:r,helpLabel:i,error:a,disabled:o,open:c,value:l,renderItem:u,trigger:d,triggerProps:f,wrapTrigger:m=e=>e,buttonRef:h,buttonProps:g,children:_}){let v=(0,H.useMemo)(()=>u(l),[l,u]),y=(0,U.default)({[P[`trigger-button`]]:!0,[P.placeholder]:l===null,[P[`open-trigger`]]:c,[P[`disabled-trigger`]]:o});return(0,W.jsxs)(`div`,{ref:e,className:(0,U.default)(t,P.container),"aria-invalid":!!a,children:[n&&(0,W.jsx)(`label`,{id:r,className:(0,U.default)({[P.disabled]:o}),children:n}),m(d?d(f):(0,W.jsxs)(`button`,{className:y,...f,ref:h,...g,disabled:o,children:[v,(0,W.jsx)(p,{className:P.chevron,width:`24`,height:`24`})]})),_,!a&&i&&(0,W.jsx)(`span`,{className:P.help,children:i}),a&&(0,W.jsxs)(`span`,{className:P.error,children:[(0,W.jsx)(s,{width:`20`,height:`20`}),a]})]})}function de(){let[e,t]=(0,H.useState)(!1),n=(0,H.useRef)(null);return(0,H.useEffect)(()=>{let e=e=>{n.current&&!n.current.contains(e.target)&&t(!1)};return document.addEventListener(`click`,e),()=>document.removeEventListener(`click`,e)},[t]),[e,t,n]}function fe(e,t,n){let r=(0,H.useRef)(null);return{listRef:r,onComboboxKeyDown:(0,H.useCallback)(({key:n})=>{switch(n){case`Escape`:t(!1);break;case`ArrowDown`:t(!0),e&&(r.current?.firstElementChild)?.focus();break;case`ArrowUp`:t(!0);break;case`Home`:t(!0),Promise.resolve().then(()=>{(r.current?.firstElementChild)?.focus()});break;case`End`:t(!0),Promise.resolve().then(()=>{(r.current?.lastElementChild)?.focus()})}},[r,e,t]),onOptionKeyDown:(0,H.useCallback)((e,i)=>{let{key:a,altKey:o}=e;switch(e.stopPropagation(),e.preventDefault(),a){case`Enter`:case` `:n(i),t(!1);break;case`Tab`:case`Escape`:t(!1);break;case`ArrowDown`:{let e=document.activeElement;r.current?.contains(e)&&e&&e.nextElementSibling?.focus();break}case`ArrowUp`:if(o)n(i),t(!1);else{let e=document.activeElement;r.current?.contains(e)&&e&&e.previousElementSibling?.focus()}break;case`Home`:(r.current?.firstElementChild)?.focus();break;case`End`:(r.current?.lastElementChild)?.focus()}},[r,n,t])}}var H,U,W,pe;function G(){return(G=t((()=>{f(),u(),o(),H=e(n(),1),U=e(a(),1),se(),ce(),E(),D(),W=r(),pe=(0,H.memo)(function({children:e,isSelected:t,isDisplayed:n,...r}){let i=(0,H.useRef)(null);return(0,H.useEffect)(()=>{t&&n&&i.current?.focus()},[t,n]),(0,W.jsxs)(`li`,{tabIndex:0,role:`option`,ref:i,"aria-selected":t,...r,children:[(0,W.jsx)(`span`,{children:e}),` `,t&&(0,W.jsx)(d,{width:`20`,height:`20`})]})});try{z.displayName=`Dropdown`,z.__docgenInfo={description:"A dropdown that lets the user select one of a set of values.\nThe type parameter `K` represents the set of values.",displayName:`Dropdown`,filePath:`/home/runner/work/compound-web/compound-web/src/components/Dropdown/Dropdown.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`The CSS class name.`,name:`className`,required:!1,tags:{},type:{name:`string`}},value:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`The controlled value of the dropdown.`,name:`value`,required:!1,tags:{},type:{name:`string | number`}},defaultValue:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`The default value of the dropdown, used when uncontrolled.`,name:`defaultValue`,required:!1,tags:{},type:{name:`string | number`}},values:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`The values of the items presented in the dropdown, in order.
These are the values provided back to onValueChange and the values provided
to renderItem, if provided.`,name:`values`,required:!0,tags:{},type:{name:`K[]`}},label:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`The label to display at the top of the dropdown
Required because it's unusual not to set this unless making a custom dropdown with a custom trigger,
in which case you may explicitly pass null.`,name:`label`,required:!0,tags:{},type:{name:`string | null`}},helpLabel:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`The help label to display at the bottom of the dropdown`,name:`helpLabel`,required:!1,tags:{},type:{name:`string`}},onValueChange:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`Callback for when the value changes.`,name:`onValueChange`,required:!1,tags:{param:`value`},type:{name:`((value: K) => void)`}},error:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`The error message to display.`,name:`error`,required:!1,tags:{},type:{name:`string`}},trigger:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`The trigger element used to open the menu.
Receives the props to apply to the trigger.
Default: a button with the selected value or the placeholder text and a chevron down icon.`,name:`trigger`,required:!1,tags:{},type:{name:`((props: DropdownTriggerProps) => ReactNode)`}},renderItem:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`A function render the node that represent a given item, given the value of that item.
To render the placeholder, null is passed.`,name:`renderItem`,required:!0,tags:{},type:{name:`(value: K | null) => ReactNode`}},ref:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:"A ref to the default trigger button.\nUnused if a custom `trigger` is provided.",name:`ref`,required:!1,tags:{},type:{name:`Ref<HTMLButtonElement>`}},disabled:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`True to make the dropdown disabled and non-interactive.
Default: false.`,name:`disabled`,required:!1,tags:{},type:{name:`boolean`}},variant:{defaultValue:{value:`listbox`},declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:`How the values are presented.
- \`"listbox"\`: a list attached below the trigger, as in a form.
- \`"menu"\`: a floating menu of items positioned beside the parent
  menu, which only opens and closes on click or keyboard. Must be rendered
  inside a Menu or ContextMenu. In a menu shown as a drawer (on mobile),
  the items are shown in the drawer itself instead.`,name:`variant`,required:!1,tags:{default:`"listbox"`},type:{name:`enum`,raw:`"menu" | "listbox"`,value:[{value:`"menu"`},{value:`"listbox"`}]}},menuTitle:{defaultValue:null,declarations:[{fileName:`compound-web/src/components/Dropdown/Dropdown.tsx`,name:`TypeLiteral`}],description:'The accessible name of the menu in the "menu" variant. Defaults to\n`label` if set. Unused in the "listbox" variant.',name:`menuTitle`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}var me,K,he,ge,_e,ve,ye,q,J,Y,X,Z,Q,be,$,xe;function Se(){return(Se=t((()=>{G(),i(),me=e(n(),1),_(),h(),k(),D(),K=r(),{expect:he,fn:ge,userEvent:_e,within:ve}=__STORYBOOK_MODULE_TEST__,ye={title:`Dropdown`,component:z,tags:[`autodocs`],parameters:{controls:{include:[`defaultValue`,`placeholder`,`error`]}},argTypes:{label:{type:`string`},error:{type:`string`},values:{type:`string`}},args:{label:`Label`,onValueChange:ge(),values:[`Option1`,`Option2`,`Option3`],renderItem:e=>e?e?.replace(`Option`,`Option `):`Select an option`}},q={parameters:{design:{type:`figma`,url:`https://www.figma.com/file/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=799-5732&t=g2Ex9sbzgku1nTIN-4`}}},J={args:{disabled:!0},parameters:{design:{type:`figma`,url:`https://www.figma.com/file/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=799-5732&t=g2Ex9sbzgku1nTIN-4`}}},Y={args:{helpLabel:`Optional help text.`},parameters:{design:{type:`figma`,url:`https://www.figma.com/file/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=799-345&t=g2Ex9sbzgku1nTIN-4`}}},X={args:{error:`Select an option`},parameters:{design:{type:`figma`,url:`https://www.figma.com/file/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=799-370&t=g2Ex9sbzgku1nTIN-4`}}},Z={args:{defaultValue:`Option2`},parameters:{design:{type:`figma`,url:`https://www.figma.com/file/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=799-381&t=g2Ex9sbzgku1nTIN-4`}}},Q={args:{trigger:e=>(0,K.jsx)(`button`,{"aria-label":`Custom trigger`,...e,children:`🐴`}),label:null},parameters:{design:{type:`figma`,url:`https://www.figma.com/design/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=13501-3908&t=udyWNnl3nVzp2l52-0`}}},be=e=>{let[t,n]=(0,me.useState)(!0);return(0,K.jsxs)(A,{title:`Settings`,open:t,onOpenChange:n,side:`right`,align:`start`,trigger:(0,K.jsx)(`button`,{children:`Open menu`}),children:[(0,K.jsx)(O,{Icon:g,label:`Profile`,onSelect:()=>{}}),(0,K.jsx)(z,{...e,variant:`menu`,trigger:e=>(0,K.jsx)(`button`,{type:`button`,...e,children:`Choose an option`})}),(0,K.jsx)(O,{Icon:m,label:`Settings`,onSelect:()=>{}})]})},$={render:e=>(0,K.jsx)(be,{...e}),args:{label:null,menuTitle:`Options`,defaultValue:`Option1`},tags:[`axe-exclude`],play:async({canvasElement:e})=>{let t=ve(e.ownerDocument.body),n=await t.findByRole(`menu`);await Promise.all(n.getAnimations().map(e=>e.finished)),await _e.click(await t.findByRole(`menuitem`,{name:`Choose an option`})),await he(t.findByRole(`menuitem`,{name:`Option 1`})).resolves.toBeVisible()}},xe=[`Default`,`Disabled`,`WithHelpLabel`,`WithError`,`WithDefaultValue`,`WithCustomTrigger`,`MenuVariantInsideMenu`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=799-5732&t=g2Ex9sbzgku1nTIN-4"
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=799-5732&t=g2Ex9sbzgku1nTIN-4"
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    helpLabel: "Optional help text."
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=799-345&t=g2Ex9sbzgku1nTIN-4"
    }
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    error: "Select an option"
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=799-370&t=g2Ex9sbzgku1nTIN-4"
    }
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: "Option2"
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/file/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=799-381&t=g2Ex9sbzgku1nTIN-4"
    }
  }
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    trigger: props => <button aria-label="Custom trigger" {...props}>
        🐴
      </button>,
    label: null
  },
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=13501-3908&t=udyWNnl3nVzp2l52-0"
    }
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: args => <InMenuTemplate {...args as ComponentProps<typeof Dropdown<string>>} />,
  args: {
    label: null,
    menuTitle: "Options",
    defaultValue: "Option1"
  },
  tags: ["axe-exclude"],
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement.ownerDocument.body);
    // Wait for the outer menu's slide-in animation to finish before opening
    // the dropdown: the dropdown's menu is positioned against the trigger's
    // position at the time it opens, so opening it mid-animation would make
    // its position (and therefore the screenshot) vary between runs.
    const outerMenu = await body.findByRole("menu");
    await Promise.all(outerMenu.getAnimations().map(a => a.finished));
    await userEvent.click(await body.findByRole("menuitem", {
      name: "Choose an option"
    }));
    await expect(body.findByRole("menuitem", {
      name: "Option 1"
    })).resolves.toBeVisible();
  }
}`,...$.parameters?.docs?.source},description:{story:`The "menu" variant, which must be inside a Menu, shows the values as a
floating menu of items beside the parent menu, level with the trigger, like
a submenu. Unlike a submenu, it only opens on click or with the keyboard
(Enter, Space or the right arrow key).`,...$.parameters?.docs?.description}}}})))()}Se();export{q as Default,J as Disabled,$ as MenuVariantInsideMenu,Q as WithCustomTrigger,Z as WithDefaultValue,X as WithError,Y as WithHelpLabel,xe as __namedExportsOrder,ye as default};