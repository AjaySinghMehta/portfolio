import { useEffect, useRef, useState, type FormEvent } from "react";
import LaptopBrowser from "./LaptopBrowser";
import MacMenuBar from "./MacMenuBar";
import { flushSync } from "react-dom";
import "./MacDesktop.css";
const apps = [
 {id:"notes",name:"Notes",icon:"▤"}, {id:"safari",name:"Safari",icon:"◈"},
 {id:"contact",name:"Mail",icon:"✉"}, {id:"calculator",name:"Calculator",icon:"▦"}, {id:"terminal",name:"Terminal",icon:">_"},
] as const;
type App = typeof apps[number]["id"];
type WindowState = {id:App;minimized:boolean;maximized:boolean;x:number;y:number};
const pages = ["About Me","Experience","Skills","Links","Say hello","My notes"];
export default function MacDesktop({theme,onThemeChange,onEdit,onClose}:{theme:"dark"|"light";onThemeChange:(theme:"dark"|"light")=>void;onEdit:(action:string)=>void;onClose:()=>void}) {
 const [windows,setWindows]=useState<WindowState[]>([{id:"notes",minimized:false,maximized:false,x:220,y:56}]);
 const [page,setPage]=useState("About Me"),[query,setQuery]=useState(""),[note,setNote]=useState(()=>{try{return localStorage.getItem("mine-desk-note")||"";}catch{return "";}});
 const [help,setHelp]=useState(false),[safariTab,setSafariTab]=useState("Projects");
 const root=useRef<HTMLDivElement>(null);
 const drag=useRef<{id:App;x:number;y:number;clientX:number;clientY:number}|null>(null);
 const visible=windows.filter(w=>!w.minimized);
 const active=visible[visible.length-1]?.id;
 const animations=useRef(new Map<App,Animation>());
 useEffect(()=>()=>{animations.current.forEach(animation=>animation.cancel());animations.current.clear();},[]);
 const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
 const windowFor=(id:App)=>root.current?.querySelector<HTMLElement>(`[data-app-window="${id}"]`);
 const dockFrames=(id:App,window:HTMLElement)=>{
  const button=root.current!.querySelector<HTMLElement>(`[data-dock-app="${id}"]`)!;
  const dock=button.parentElement!;
  const x=dock.offsetLeft-dock.offsetWidth/2+button.offsetLeft+button.offsetWidth/2;
  const y=dock.offsetTop+button.offsetTop+button.offsetHeight/2;
  const dx=x-window.offsetLeft-window.offsetWidth/2,dy=y-window.offsetTop-window.offsetHeight;
  return [
   {transform:"translate(0,0) scale(1)",clipPath:"polygon(0 0,100% 0,100% 100%,0 100%)",opacity:1,offset:0},
   {transform:`translate(${dx*.12}px,${dy*.12}px) scale(.94,.84)`,clipPath:"polygon(0 0,100% 0,72% 100%,28% 100%)",opacity:1,offset:.32},
   {transform:`translate(${dx*.68}px,${dy*.68}px) scale(.32,.35)`,clipPath:"polygon(0 0,100% 0,61% 100%,39% 100%)",opacity:1,offset:.7},
   {transform:`translate(${dx}px,${dy}px) scale(.05,.025)`,clipPath:"polygon(0 0,100% 0,100% 100%,0 100%)",opacity:.3,offset:1},
  ];
 };
 const animate=(id:App,element:HTMLElement,frames:Keyframe[],done?:()=>void)=>{
  element.style.transformOrigin="50% 100%";
  const animation=element.animate(frames,{duration:620,easing:"cubic-bezier(.35,0,.2,1)",fill:"both"});
  animations.current.set(id,animation);
  animation.onfinish=()=>{animations.current.delete(id);if(done)flushSync(done);animation.cancel();};
 };
 const open=(id:App)=>{
  if(animations.current.has(id))return;
  const existing=windows.find(w=>w.id===id),reveal=!existing||existing.minimized;
  flushSync(()=>setWindows(current=>[...current.filter(w=>w.id!==id),existing?{...existing,minimized:false}:{id,minimized:false,maximized:false,x:200+(current.length%3)*24,y:52+(current.length%3)*20}]));
  const element=windowFor(id);
  if(reveal&&element&&!reduced())animate(id,element,dockFrames(id,element).reverse().map(frame=>({...frame,offset:1-frame.offset})));
  const icon=root.current?.querySelector<HTMLElement>(`[data-dock-app="${id}"]`);
  if(!reduced())icon?.animate([{transform:"translateY(0)"},{transform:"translateY(-10px)"},{transform:"translateY(0)"}],{duration:400,easing:"ease-out"});
 };
 const focus=(id:App)=>setWindows(current=>[...current.filter(w=>w.id!==id),...current.filter(w=>w.id===id)]);
 const change=(id:App,action:"close"|"minimize"|"maximize")=>{
  if(animations.current.has(id))return;
  const element=windowFor(id);
  const commit=()=>setWindows(current=>action==="close"?current.filter(w=>w.id!==id):current.map(w=>w.id===id?{...w,minimized:action==="minimize",maximized:action==="maximize"?!w.maximized:w.maximized}:w));
  if(!element||reduced()){commit();return;}
  if(action==="minimize"){animate(id,element,dockFrames(id,element),commit);return;}
  if(action==="close"){animate(id,element,[{transform:"scale(1)",opacity:1},{transform:"scale(.94)",opacity:0}],commit);return;}
  const before={x:element.offsetLeft,y:element.offsetTop,w:element.offsetWidth,h:element.offsetHeight};
  flushSync(commit);
  element.style.transformOrigin="0 0";
  const animation=element.animate([{transform:`translate(${before.x-element.offsetLeft}px,${before.y-element.offsetTop}px) scale(${before.w/element.offsetWidth},${before.h/element.offsetHeight})`},{transform:"none"}],{duration:480,easing:"cubic-bezier(.22,1,.36,1)"});
  animations.current.set(id,animation);animation.onfinish=()=>{animations.current.delete(id);};
 };
 useEffect(()=>{try{localStorage.setItem("mine-desk-note",note);}catch{/* Browser storage may be disabled. */}},[note]);
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="Escape")onClose();};document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key);},[onClose]);
 const action=(value:string)=>{
  if(value==="close")onClose();
  else if(value==="toggle-theme")onThemeChange(theme==="dark"?"light":"dark");
  else if(value.startsWith("theme:"))onThemeChange(value.slice(6) as "dark"|"light");
  else if(value==="help")setHelp(v=>!v);
  else if(value.startsWith("tab:")){const tab=value.slice(4);if(tab==="Notes"){open("notes");setPage("My notes");}else if(tab==="About"){open("notes");setPage("About Me");}else if(tab==="Contact")open("contact");else {setSafariTab(tab);open("safari");}}
  else onEdit(value);
 };
 const now=new Date(),days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),offset=(new Date(now.getFullYear(),now.getMonth(),1).getDay()+6)%7;
 return <div ref={root} className={`mac-desktop desktop-${theme}`} role="region" aria-label="Mine's computer screen">
  <MacMenuBar theme={theme} appName={apps.find(a=>a.id===active)?.name||"Finder"} onAction={action}/>
  <div className="desktop-widgets"><div className="calendar-widget"><strong>{now.toLocaleDateString("en-IN",{month:"long"})}</strong><div className="calendar-grid">{"MTWTFSS".split("").map((d,i)=><small key={`day${i}`}>{d}</small>)}{Array.from({length:offset},(_,i)=><i key={`blank${i}`}/>)}{Array.from({length:days},(_,i)=><span className={i+1===now.getDate()?"today":""} key={i}>{i+1}</span>)}</div></div><div className="profile-widget"><small>MINE'S WORKSPACE</small><strong>Build.<br/>Create.<br/>Explore.</strong><span>Software · AI · Adventure</span></div><div className="focus-widget"><span className="focus-dot"/>CURRENTLY BUILDING<strong>Multilingual AI<br/>&amp; real-time experiences.</strong><small>Anuvadini Foundation · AICTE</small></div></div>
  <div className="desktop-files"><button onClick={()=>{open("notes");setPage("Experience");}}><span>▧</span>Experience</button><button onClick={()=>open("safari")}><span>▣</span>Projects</button></div>
  {help&&<div className="desktop-help" role="status">Open an app from the Dock. Use the red, yellow and green buttons to close, minimize and maximize. Type in My notes or Terminal with your keyboard or the desk keys.<button onClick={()=>setHelp(false)}>Got it</button></div>}
  {windows.map((win,index)=><div key={win.id} data-app-window={win.id} className={`desktop-window app-${win.id}${win.maximized?" maximized":""}${active===win.id?" window-active":""}`} style={{left:win.maximized?0:win.x,top:win.maximized?30:win.y,zIndex:10+index,display:win.minimized?"none":"flex"}} onPointerDown={()=>focus(win.id)} role="group" aria-label={`${apps.find(a=>a.id===win.id)!.name} window`}>
   <div className="desktop-titlebar" onDoubleClick={()=>change(win.id,"maximize")} onPointerDown={e=>{if(win.maximized||(e.target as HTMLElement).closest("button"))return;e.currentTarget.setPointerCapture(e.pointerId);drag.current={id:win.id,x:win.x,y:win.y,clientX:e.clientX,clientY:e.clientY};}} onPointerMove={e=>{const start=drag.current;if(!start||start.id!==win.id)return;const box=root.current!.getBoundingClientRect();const x=Math.max(0,Math.min(1120-e.currentTarget.parentElement!.offsetWidth,start.x+(e.clientX-start.clientX)*1120/box.width));const y=Math.max(30,Math.min(598-150,start.y+(e.clientY-start.clientY)*598/box.height));setWindows(current=>current.map(w=>w.id===win.id?{...w,x,y}:w));}} onPointerUp={()=>{drag.current=null;}} onPointerCancel={()=>{drag.current=null;}}>
    <div className="window-controls">{(["close","minimize","maximize"] as const).map((control,i)=><button key={control} className={`control-${control}`} aria-label={`${control[0].toUpperCase()+control.slice(1)} ${apps.find(a=>a.id===win.id)!.name}`} title={control} onDoubleClick={e=>e.stopPropagation()} onClick={()=>change(win.id,control)}>{["×","−","↗"][i]}</button>)}</div><strong>{apps.find(a=>a.id===win.id)!.name}</strong><span>{win.id==="notes"?"✎":""}</span>
   </div>
   <div className="desktop-window-body">
    {win.id==="notes"&&<div className="mac-notes"><aside><input aria-label="Search notes" placeholder="⌕ Search" value={query} onChange={e=>setQuery(e.target.value)}/><small>Pinned</small>{pages.filter(p=>p.toLowerCase().includes(query.toLowerCase())).map(p=><button key={p} className={page===p?"note-selected":""} onClick={()=>setPage(p)}><strong>{p}</strong><span>{p==="About Me"?"Software meets AI.":p==="My notes"?"Your own space to write.":"Mine's portfolio"}</span></button>)}{!pages.some(p=>p.toLowerCase().includes(query.toLowerCase()))&&<p>No matching notes.</p>}</aside><article><time>{now.toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}</time><h1>{page}</h1>
     {page==="About Me"&&<><p>Hi, I'm Mine, a Senior Software Development Engineer building full-stack platforms, native mobile apps and multilingual AI experiences.</p><p>I'm currently at Anuvadini Foundation (AICTE), where I work on conversational AI, IVR and real-time communication systems.</p><p>From self-hosted models and prompt engineering to LiveKit, WebRTC and mobile keyboards, I enjoy turning complex technology into useful products.</p><p>Outside the code: cameras, adventure bikes and new trails.</p><p>Let's build something together.</p><a href="mailto:Sapramine@gmail.com">Sapramine@gmail.com</a></>}
     {page==="Experience"&&<><h2>Anuvadini Foundation (AICTE)</h2><p>Senior Software Development Engineer<br/>November 2024 – present</p><p>Multilingual AI, model hosting and training, voice agents, IVR, native apps, speech pipelines and real-time communication.</p><h2>Keywords Studios</h2><p>Worked at Keywords until November 2024.</p></>}
     {page==="Skills"&&<><h2>AI &amp; voice</h2><p>Python · FastAPI · vLLM · LLMs · Prompt engineering · Model training · Self-hosted AI · Azure Speech · IVR</p><h2>Web &amp; real-time</h2><p>React · TypeScript · Node.js · LiveKit · WebRTC · Real-time messaging</p><h2>Mobile</h2><p>Kotlin · Swift · Jetpack Compose · SwiftUI · ML Kit · TensorFlow Lite</p></>}
     {page==="Links"&&<><p>Explore my work and the things I'm curious about.</p><button className="note-link" onClick={()=>open("safari")}>Open projects, gadgets &amp; India treks ↗</button><a href="mailto:Sapramine@gmail.com">Email Mine ↗</a></>}
     {page==="Say hello"&&<><p>Have a project, an idea or something you'd like to discuss?</p><a href="mailto:Sapramine@gmail.com">Sapramine@gmail.com</a><button className="note-link" onClick={()=>open("contact")}>Write me a message →</button></>}
     {page==="My notes"&&<><p>Your draft is saved in this browser.</p><textarea autoFocus aria-label="Your note" data-workspace-notes placeholder="Start typing…" value={note} maxLength={5000} onChange={e=>setNote(e.target.value)}/></>}
    </article></div>}
    {win.id==="safari"&&<LaptopBrowser embedded initialTab={safariTab} theme={theme} onThemeChange={onThemeChange} onEdit={onEdit} onClose={()=>change(win.id,"close")}/>}
    {win.id==="contact"&&<MacMail/>}
    {win.id==="calculator"&&<Calculator/>}
    {win.id==="terminal"&&<Terminal onOpen={open}/>}
   </div>
  </div>)}
  <nav className="mac-dock" aria-label="Application Dock">{apps.map(app=><button key={app.id} data-dock-app={app.id} className={`dock-app dock-${app.id}`} aria-label={`Open ${app.name}`} title={app.name} onClick={()=>open(app.id)}><span><AppIcon id={app.id}/></span><small>{app.name}</small>{windows.some(w=>w.id===app.id)&&<i/>}</button>)}<span className="dock-divider"/><button className="dock-app dock-home" aria-label="Back to portfolio" onClick={onClose}><span><img src="/images/mac-apps/finder.png" alt="" width="56" height="56" draggable={false}/></span><small>Portfolio</small></button></nav>
 </div>;
}
function MacMail(){
 const [from,setFrom]=useState(""),[subject,setSubject]=useState(""),[message,setMessage]=useState(""),[status,setStatus]=useState("");
 const submit=(e:FormEvent)=>{
  e.preventDefault();
  const body=`From: ${from}\n\n${message}`;
  location.href=`mailto:Sapramine@gmail.com?subject=${encodeURIComponent(subject||"Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
  setStatus("Draft opened in your email app. Review it there before sending.");
 };
 return <form className="mac-mail" onSubmit={submit}>
  <div className="mail-toolbar" aria-label="Mail compose toolbar">
   <button className="mail-send" type="submit" title="Prepare email" aria-label="Prepare email">↑</button>
   <span className="mail-toolbar-divider"/>
   <button type="button" title="Formatting" aria-label="Formatting">Aa</button>
   <button type="button" title="Emoji" aria-label="Emoji">☺</button>
   <button type="button" title="Attach a file" aria-label="Attach a file">⌕</button>
   <button type="button" title="Insert photo" aria-label="Insert photo">▧</button>
   <span className="mail-compose-title">New Message</span>
  </div>
  <div className="mail-addresses">
   <div><span>To:</span><strong>Sapramine@gmail.com</strong></div>
   <label><span>From:</span><input name="from" type="email" required autoComplete="email" placeholder="Enter your email" value={from} onChange={e=>setFrom(e.target.value)}/></label>
   <label><span>Subject:</span><input name="subject" placeholder="What would you like to discuss?" value={subject} maxLength={180} onChange={e=>setSubject(e.target.value)}/></label>
  </div>
  <div className="mail-formatbar" aria-hidden="true"><span>Helvetica</span><span>Regular</span><span>13</span><b>B</b><i>I</i><u>U</u><span>☰</span><span>≡</span></div>
  <label className="mail-message"><span className="sr-only">Message</span><textarea required autoFocus name="message" placeholder="Write your message…" value={message} maxLength={5000} onChange={e=>setMessage(e.target.value)}/></label>
  <div className="mail-status"><span>{status||"Your message stays on this device until you prepare the email."}</span><button type="submit">Prepare email</button></div>
 </form>;
}
function Terminal({onOpen}:{onOpen:(id:App)=>void}) {
 const [command,setCommand]=useState(""),[lines,setLines]=useState(["Welcome to Mine's workspace.","Type help to see available commands."]);
 const submit=(e:FormEvent)=>{e.preventDefault();const cmd=command.trim().toLowerCase();let output="";
 if(cmd==="clear"){setLines([]);setCommand("");return;}
 if(cmd==="help")output="help · about · skills · projects · contact · date · clear";
 else if(cmd==="about")output="Mine — Senior Software Development Engineer, Anuvadini Foundation (AICTE).";
 else if(cmd==="skills")output="AI / IVR / Python / React / TypeScript / Kotlin / Swift / LiveKit / WebRTC";
 else if(cmd==="projects"){onOpen("safari");output="Opening Projects in Safari…";}
 else if(cmd==="contact"){onOpen("contact");output="Opening Mail…";}
 else if(cmd==="date")output=new Date().toLocaleString("en-IN");
 else output=cmd?`Command not found: ${command}. Try help.`:"";
 setLines(previous=>[...previous,`mine@portfolio ~ % ${command}`,output].slice(-60));setCommand("");};
 return <div className="desktop-terminal"><div className="terminal-log" role="log">{lines.map((line,i)=><div key={i}>{line||"\u00a0"}</div>)}</div><form onSubmit={submit}><label htmlFor="terminal-command">mine@portfolio ~ %</label><input autoFocus id="terminal-command" aria-label="Terminal command" value={command} onChange={e=>setCommand(e.target.value)} autoComplete="off" spellCheck={false}/><button type="submit">↵</button></form></div>;
}
function Calculator(){
 const [display,setDisplay]=useState("0");const [stored,setStored]=useState<number|null>(null);const [operator,setOperator]=useState("");const [replace,setReplace]=useState(true);
 const calculate=(a:number,b:number,op:string)=>op==="+"?a+b:op==="−"?a-b:op==="×"?a*b:a/b;
 const press=(key:string)=>{const value=Number(display);
 if(key==="AC"){setDisplay("0");setStored(null);setOperator("");setReplace(true);}
 else if(key==="±")setDisplay(String(-value));else if(key==="%")setDisplay(String(value/100));
 else if(["+","−","×","÷","="].includes(key)){const result=stored!==null&&operator&&!replace?calculate(stored,value,operator):value;setDisplay(Number.isFinite(result)?String(Number(result.toPrecision(12))):"Error");setStored(key==="="?null:result);setOperator(key==="="?"":key);setReplace(true);}
 else {setDisplay(replace?(key==="."?"0.":key):key==="."&&display.includes(".")?display:(display==="0"&&key!=="."?key:(display+key).slice(0,14)));setReplace(false);}};
 return <div className="desktop-calculator"><output aria-label="Calculator result">{display}</output><div>{["AC","±","%","÷","7","8","9","×","4","5","6","−","1","2","3","+","0",".","="].map(key=><button className={key==="0"?"calc-zero":["÷","×","−","+","="].includes(key)?"calc-operator":""} onClick={()=>press(key)} key={key}>{key}</button>)}</div></div>;
}



function AppIcon({id}:{id:App}) {
 return <img src={`/images/mac-apps/${id==="contact"?"mail":id}.png`} alt="" width="56" height="56" draggable={false}/>;
}
