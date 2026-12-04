import { useEffect, useRef, useState } from "react";
import { MAC_ROWS, CODE_ALIASES, type KeyDef } from "./keyboardLayout";
import type { KeyMotion } from "./utils/typingHands";
import "./DeskKeyboard.css";
export default function DeskKeyboard({theme,onPress,onClose,onKeyMotion}:{theme:"dark"|"light";onPress:(key:KeyDef,shift:boolean,caps:boolean)=>void;onClose:()=>void;onKeyMotion:(event:KeyMotion)=>void}) {
 const [held,setHeld]=useState<string[]>([]),[shift,setShift]=useState(false),[caps,setCaps]=useState(false);
 const keyboard=useRef<HTMLDivElement>(null), timers=useRef(new Set<number>());
 const pointers=useRef(new Set<string>());
 const motion=useRef(onKeyMotion);motion.current=onKeyMotion;
 const start=(code:string,thumb?:"L"|"R")=>{
  const key=keyboard.current?.querySelector<HTMLElement>(`[data-code="${code}"]`);
  if(!key)return;
  let x=key.offsetWidth/2,y=key.offsetHeight/2,element:HTMLElement|null=key;
  while(element && element!==keyboard.current?.parentElement){x+=element.offsetLeft;y+=element.offsetTop;element=element.offsetParent as HTMLElement|null;}
  motion.current({code,down:true,x,y,thumb});
 };
 const stop=(code:string)=>motion.current({code,down:false});
 useEffect(()=>{
  const pressed=new Set<string>();
  const down=(e:KeyboardEvent)=>{const code=CODE_ALIASES[e.code]||e.code;if(!pressed.has(code)){pressed.add(code);start(code);}setHeld(keys=>keys.includes(code)?keys:[...keys,code]);};
  const up=(e:KeyboardEvent)=>{const code=CODE_ALIASES[e.code]||e.code;pressed.delete(code);stop(code);setHeld(keys=>keys.filter(k=>k!==code));};
  const clear=()=>{pressed.forEach(stop);pressed.clear();pointers.current.forEach(stop);pointers.current.clear();setHeld([]);};
  const releasePointers=()=>{const codes=[...pointers.current];pointers.current.clear();codes.forEach(stop);setHeld(keys=>keys.filter(code=>!codes.includes(code)));};
  const visibility=()=>{if(document.hidden)clear();};
  document.addEventListener("keydown",down);window.addEventListener("keyup",up,true);window.addEventListener("blur",clear);
  window.addEventListener("pointerup",releasePointers,true);window.addEventListener("pointercancel",releasePointers,true);document.addEventListener("visibilitychange",visibility);
  const pending=timers.current;
  return()=>{clear();document.removeEventListener("keydown",down);window.removeEventListener("keyup",up,true);window.removeEventListener("blur",clear);window.removeEventListener("pointerup",releasePointers,true);window.removeEventListener("pointercancel",releasePointers,true);document.removeEventListener("visibilitychange",visibility);pending.forEach(clearTimeout);};
 },[]);
 const tap=(key:KeyDef,thumb?:"L"|"R",sustained=false)=>{
  if(sustained)pointers.current.add(key.code);
  start(key.code,thumb);setHeld(keys=>[...keys,key.code]);
  const timer=window.setTimeout(()=>{if(!pointers.current.has(key.code)){stop(key.code);setHeld(keys=>keys.filter(k=>k!==key.code));}timers.current.delete(timer);},180);timers.current.add(timer);
  if(key.code.startsWith("Shift")){setShift(value=>!value);return;}if(key.code==="CapsLock"){setCaps(value=>!value);return;}if(key.code==="Escape"){onClose();return;}
  onPress(key,shift,caps);if(key.char)setShift(false);
 };
 return <div ref={keyboard} className={`desk-keyboard keyboard-${theme}`} role="group" aria-label={`${theme} Mac keyboard`}>
  {MAC_ROWS.map((row,r)=><div className={`desk-key-row${r===0?" function-row":""}`} key={r}>{row.map(key=>{const active=held.includes(key.code)||(key.code.startsWith("Shift")&&shift)||(key.code==="CapsLock"&&caps);return <button key={key.id} type="button" className={`desk-key${active?" key-held":""}${key.groupGap?" key-gap":""}${key.kind!=="normal"?" key-modifier":""}`} style={{flex:key.width}} aria-label={key.code==="Space"?"Space":key.code==="Backspace"?"Delete":key.code==="Enter"?"Return":key.label||key.id} aria-pressed={active} data-code={key.code} onPointerDown={e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);const width=e.currentTarget.offsetWidth;tap(key,key.code==="Space"?(e.nativeEvent.offsetX<width/2?"L":"R"):undefined,true);}} onPointerUp={()=>{pointers.current.delete(key.code);stop(key.code);setHeld(keys=>keys.filter(k=>k!==key.code));}} onPointerCancel={()=>{pointers.current.delete(key.code);stop(key.code);setHeld(keys=>keys.filter(k=>k!==key.code));}} onLostPointerCapture={()=>{pointers.current.delete(key.code);stop(key.code);setHeld(keys=>keys.filter(k=>k!==key.code));}} onClick={e=>{if(e.detail===0)tap(key);}}><span>{key.sub&&<small>{key.sub}</small>}{key.label}</span></button>;})}</div>)}
 </div>;
}



