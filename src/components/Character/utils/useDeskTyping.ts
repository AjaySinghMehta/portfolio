import { useEffect, useRef } from "react";
import type { KeyDef } from "../keyboardLayout";
type Editable=HTMLInputElement|HTMLTextAreaElement;
export default function useDeskTyping(host: HTMLElement) {
 const last=useRef<Editable|null>(null);
 useEffect(()=>{const focus=(e:FocusEvent)=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)last.current=e.target;};host.addEventListener("focusin",focus);return()=>host.removeEventListener("focusin",focus);},[host]);
 const visible=(el:Editable)=>host.contains(el)&&el.getClientRects().length>0;
 const target=()=>last.current&&visible(last.current)?last.current:[...host.querySelectorAll<Editable>("[data-workspace-notes],textarea,input")].find(visible);
 const change=(el:Editable,value:string,caret:number)=>{const setter=Object.getOwnPropertyDescriptor(el instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,"value")!.set!;setter.call(el,value);el.dispatchEvent(new Event("input",{bubbles:true}));el.focus({preventScroll:true});try{el.setSelectionRange(caret,caret);}catch{/* Email fields do not expose a selection API. */}};
 const press=(key:KeyDef,shift:boolean,caps:boolean)=>{
  const el=target();if(!el)return;last.current=el;
  if(key.code==="Tab"){const fields=[...host.querySelectorAll<Editable>("textarea,input:not([type=hidden])")];const next=fields[(fields.indexOf(el)+(shift?fields.length-1:1))%fields.length];next?.focus({preventScroll:true});return;}
  const start=el.selectionStart??el.value.length,end=el.selectionEnd??start;
  if(key.code==="ArrowLeft"||key.code==="ArrowRight"){el.focus({preventScroll:true});try{const caret=Math.max(0,Math.min(el.value.length,start+(key.code==="ArrowLeft"?-1:1)));el.setSelectionRange(caret,caret);}catch{/* Not supported by every input type. */}return;}
  let text=key.char;
  if(key.code==="Backspace"){const from=start===end?start-(Array.from(el.value.slice(0,start)).pop()?.length||0):start;change(el,el.value.slice(0,from)+el.value.slice(end),from);return;}
  if(key.code==="Enter"&&!(el instanceof HTMLTextAreaElement)){el.closest("form")?.requestSubmit();return;}
  if(!text)return;
  if(/^[a-z]$/.test(text))text=shift!==caps?text.toUpperCase():text;
  else if(shift&&key.sub)text=key.sub;
  const value=el.value.slice(0,start)+text+el.value.slice(end);
  if(el.maxLength>=0&&value.length>el.maxLength)return;
  change(el,value,start+text.length);
 };
 const edit=(action:string)=>{const el=target();if(!el)return;el.focus({preventScroll:true});if(action==="clear")change(el,"",0);if(action==="select-all")el.select();};
 return {press,edit};
}

