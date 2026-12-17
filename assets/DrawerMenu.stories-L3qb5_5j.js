import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-Dl6wxFMh.js";import{t as n}from"./jsx-runtime-DclU3Yl9.js";import{t as r}from"./dist-GvhYqt_M.js";import{a as i,i as a,n as o,o as s,r as c,t as l}from"./notifications-BtNtqGRJ.js";import{n as u,t as d}from"./user-profile-2nbDGeNQ.js";import{n as f,t as p}from"./MenuItem-D5Ely6Rg.js";import{a as m,n as h,o as g,t as _}from"./DrawerMenu-aEEAZxHZ.js";import{n as v,t as y}from"./Separator-KAX4dTm-.js";var b,x,S,C,w,T;function E(){return(E=e((()=>{t(),r(),d(),l(),s(),c(),h(),g(),f(),v(),b=n(),x=e=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(`div`,{className:m.bg}),(0,b.jsxs)(_,{...e,title:`Settings`,children:[(0,b.jsx)(p,{Icon:u,label:`Profile`,onSelect:()=>{}}),(0,b.jsx)(p,{Icon:o,label:`Notifications`,onSelect:()=>{}}),(0,b.jsx)(p,{Icon:i,label:`Feedback`,onSelect:()=>{}}),(0,b.jsx)(y,{}),(0,b.jsx)(p,{kind:`critical`,Icon:a,label:`Sign out`,onSelect:()=>{}})]})]}),S={title:`Menu/DrawerMenu`,component:x,argTypes:{},args:{}},C={args:{}},w={render:e=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(`div`,{className:m.bg}),(0,b.jsx)(_,{...e,title:`Settings`,children:Array.from({length:30},(e,t)=>(0,b.jsx)(p,{Icon:o,label:`Item ${t+1}`,onSelect:()=>{}},t))})]}),args:{},parameters:{design:{type:`figma`,url:`https://www.figma.com/design/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=15001-41548&t=RLC8Yo2JsfB3rYqz-4`}}},T=[`DrawerMenu`,`WithManyItems`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: args => <>
      <div className={drawerStyles.bg} />
      <DrawerMenuComponent {...args} title="Settings">
        {Array.from({
        length: 30
      }, (_, i) => <MenuItem key={i} Icon={NotificationsIcon} label={\`Item \${i + 1}\`} onSelect={() => {}} />)}
      </DrawerMenuComponent>
    </>,
  args: {},
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/rTaQE2nIUSLav4Tg3nozq7/Compound-Web-Components?node-id=15001-41548&t=RLC8Yo2JsfB3rYqz-4"
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}E();export{C as DrawerMenu,w as WithManyItems,T as __namedExportsOrder,S as default};