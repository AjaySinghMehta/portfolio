import { useEffect, useRef, useState } from "react";
import "./MacMenuBar.css";
const menus:Record<string,{label:string;action:string;shortcut?:string}[]>={
 Mac:[{label:"About Mine",action:"tab:About"},{label:"Switch appearance",action:"toggle-theme"},{label:"Back to portfolio",action:"close"}],
 File:[{label:"Open Notes",action:"tab:Notes",shortcut:"Notes"},{label:"Contact Mine",action:"tab:Contact"},{label:"Close workspace",action:"close",shortcut:"Esc"}],
 Edit:[{label:"Select all",action:"select-all",shortcut:"⌘A"},{label:"Clear current field",action:"clear"}],
 View:[{label:"Light appearance",action:"theme:light"},{label:"Dark appearance",action:"theme:dark"},{label:"Explore treks",action:"tab:India Treks"}],
 Window:[{label:"Notes",action:"tab:Notes"},{label:"Projects",action:"tab:Projects"},{label:"Back to portfolio",action:"close"}],
 Help:[{label:"Keyboard shortcuts",action:"help"},{label:"Contact Mine",action:"tab:Contact"}],
};
export default function MacMenuBar({theme,onAction,appName="Safari"}:{appName?:string;theme:"dark"|"light";onAction:(action:string)=>void}) {
 const [active,setActive]=useState<string|null>(null),[now,setNow]=useState(()=>new Date());
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const timer=setInterval(()=>setNow(new Date()),60000);return()=>clearInterval(timer);},[]);
 useEffect(()=>{
  if(!active)return;
  const outside=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node))setActive(null);};
  const key=(e:KeyboardEvent)=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();setActive(null);root.current?.querySelector<HTMLButtonElement>(`[data-menu="${active}"]`)?.focus();}};
  document.addEventListener("pointerdown",outside);document.addEventListener("keydown",key,true);
  return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",key,true);};
 },[active]);
 const menuButton=(name:string)=> <div className="mac-menu-group" key={name}>
  <button data-menu={name} aria-label={name==="Mac"?"Mac menu":name} aria-haspopup="menu" aria-expanded={active===name} className={active===name?"menu-open":""} onPointerEnter={()=>{if(active)setActive(name);}} onClick={()=>setActive(value=>value===name?null:name)}>{name==="Mac"?<svg
                width="15"
                height="19"
                viewBox="0 0 110 140"
                fill="currentColor"
                style={{ display: 'block' }}
              >
                <path d="M0 0 C5.58236403 2.09904125 9.60467483 0.88914551 14.97265625 -1.09375 C24.52115711 -4.439908 34.11309717 -4.54862597 43.35546875 -0.23046875 C48.12396107 2.4076135 50.86575425 5.08527779 53.41015625 9.90625 C52.35828125 10.69 51.30640625 11.47375 50.22265625 12.28125 C44.71078889 17.03285979 41.56508326 23.28635633 40.47265625 30.46875 C40.03168138 38.29605399 41.87292643 44.10920342 46.82421875 50.18359375 C49.69950343 53.3067478 52.89615914 55.56358526 56.41015625 57.90625 C53.62981681 69.36905295 47.16852412 82.51930379 37.16015625 89.40625 C32.57853571 91.90531575 28.55304343 92.53884155 23.41015625 91.90625 C21.37403354 91.28785199 19.35323208 90.61750058 17.34765625 89.90625 C8.57237805 86.84256185 3.23794872 88.20952158 -5.43359375 91.00390625 C-10.61364364 92.48483636 -14.47478385 92.64004629 -19.65234375 90.84375 C-33.68747534 81.58653555 -41.78781841 64.33028781 -45.19067383 48.33569336 C-47.46721739 34.48010623 -46.65131557 19.75938694 -38.46484375 8.03125 C-28.23499655 -4.14713952 -14.17528672 -5.71090688 0 0 Z" transform="translate(45.58984375,33.09375)" />
                <path d="M0 0 C0.57231958 7.72631433 -0.96546021 14.10973315 -5.80078125 20.30859375 C-10.93255592 25.73930675 -15.29387058 28.82351765 -22.9375 29.1875 C-23.948125 29.125625 -24.95875 29.06375 -26 29 C-26.59493662 20.81962143 -24.35167303 14.76774508 -19.375 8.25 C-14.46051828 2.89895264 -7.38077314 -0.97115436 0 0 Z" transform="translate(76,0)" />
              </svg>:name}</button>
  {active===name&&<div className="mac-menu-popup" role="menu" aria-label={`${name} menu`} onKeyDown={e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const items=[...e.currentTarget.querySelectorAll<HTMLButtonElement>("button")];const index=items.indexOf(document.activeElement as HTMLButtonElement);items[(index+(e.key==="ArrowDown"?1:items.length-1)+items.length)%items.length]?.focus();}}}>{menus[name].map(item=><button key={item.action} role="menuitem" onClick={()=>{setActive(null);onAction(item.action);}}><span>{item.label}</span><small>{item.shortcut}</small></button>)}</div>}
 </div>;
 return <div ref={root} className={`mac-os-menubar menu-${theme}`} aria-label="Computer menu bar">
  {menuButton("Mac")}<strong>{appName}</strong>{["File","Edit","View","Window","Help"].map(menuButton)}
  <div className="mac-menu-status"><button aria-label={`Switch to ${theme==="dark"?"light":"dark"} appearance`} title="Switch appearance" onClick={()=>onAction("toggle-theme")}>{theme==="dark"?"☾":"☀"}</button><span aria-hidden="true" className="menu-wifi">◔</span><span aria-hidden="true" className="menu-battery"/><time>{now.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"})}　{now.toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"})}</time></div>
 </div>;
}

