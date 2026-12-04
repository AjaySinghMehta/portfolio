import { useEffect, useState, FormEvent } from "react";
import treks from "./treks.json";
import "./LaptopBrowser.css";
import MacMenuBar from "./MacMenuBar";
const tabs = ["Notes", "Contact", "Projects", "Gadgets", "About", "India Treks"];
export default function LaptopBrowser({ onClose, theme, onThemeChange, onEdit, embedded=false, initialTab="Notes" }: { embedded?:boolean;initialTab?:string; onClose: () => void; theme: "dark"|"light"; onThemeChange:(theme:"dark"|"light")=>void; onEdit:(action:string)=>void }) {

 const [tab, setTab] = useState(initialTab), [search, setSearch] = useState("");
 useEffect(()=>{if(!embedded)document.querySelector<HTMLTextAreaElement>("[data-workspace-notes]")?.focus({preventScroll:true});},[]);
 useEffect(()=>setTab(initialTab),[initialTab]);
 const [draft, setDraft] = useState(false);
 const [note,setNote]=useState("");
 const [help,setHelp]=useState(false);
 const menuAction=(action:string)=>{
  if(action.startsWith("tab:"))setTab(action.slice(4));
  else if(action.startsWith("theme:"))onThemeChange(action.slice(6) as "dark"|"light");
  else if(action==="toggle-theme")onThemeChange(theme==="dark"?"light":"dark");
  else if(action==="close")onClose();
  else if(action==="help")setHelp(value=>!value);
  else onEdit(action);
 };
 useEffect(()=>{const key=(e:KeyboardEvent)=>{if(e.key==="Escape"&&!embedded)onClose();};document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key);},[onClose]);
 function submit(e: FormEvent<HTMLFormElement>) {
  e.preventDefault(); const data = new FormData(e.currentTarget);
  const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\n\n${data.get("message")}`;
  location.href = `mailto:Sapramine@gmail.com?subject=${encodeURIComponent("Portfolio enquiry from " + data.get("name"))}&body=${encodeURIComponent(body)}`; setDraft(true);
 }
 return <div className={`laptop-browser in-scene-browser workspace-${theme}`} role="region" aria-label={embedded?"Safari content":"Mine's computer screen"}>
 <div className="macbook-camera" aria-hidden="true"><i/></div>
 <header className="safari-chrome">
 <MacMenuBar theme={theme} onAction={menuAction}/>
 <div className="safari-toolbar"><div className="traffic-lights" aria-label="Decorative window controls"><span title="Close (decorative)"/><span title="Minimize (decorative)"/><span title="Maximize (decorative)"/></div><div className="safari-navigation" aria-hidden="true"><span>▥</span><span>‹</span><span>›</span></div><div className="safari-url"><span aria-hidden="true">♧</span><span>mine.portfolio / {tab.toLowerCase()}</span><span aria-hidden="true">⟳</span></div><div className="safari-tools" aria-hidden="true">↥　＋　▣</div></div>
 <div role="tablist" aria-label="Workspace tabs">{tabs.map((name,i) => <button key={name} id={`computer-tab-${i}`} role="tab" aria-selected={tab===name} aria-controls="computer-panel" tabIndex={tab===name?0:-1} onClick={()=>setTab(name)} onKeyDown={e=>{if(["ArrowLeft","ArrowRight","Home","End"].includes(e.key)){e.preventDefault();const n=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+(e.key==="ArrowRight"?1:tabs.length-1))%tabs.length;setTab(tabs[n]);document.getElementById(`computer-tab-${n}`)?.focus();}}}>{name}</button>)}</div>
 </header>
 {help&&<div className="workspace-help" role="status">Click a field, then type or use the desk keys. Shift and Caps change case. Escape returns to the portfolio.<button onClick={()=>setHelp(false)} aria-label="Dismiss keyboard help">×</button></div>}
 <section id="computer-panel" role="tabpanel" aria-labelledby={`computer-tab-${tabs.indexOf(tab)}`}>
 {tab==="Notes"&&<div className="workspace-notes"><div className="notes-title"><div><small>MY WORKSPACE</small><h2>Make a note.</h2></div><span>{note.length} characters</span></div><p>Type here with your keyboard, or click the keys on the desk.</p><label className="notes-label">Your note<textarea data-workspace-notes value={note} onChange={e=>setNote(e.target.value)} placeholder="Hello, Mine…" maxLength={5000} spellCheck={false}/></label></div>}
 {tab==="Contact"&&<><small>LET'S BUILD SOMETHING</small><h2>Ping me.</h2><p>Tell me what you have in mind and how I can reach you.</p><form onSubmit={submit}>
 <label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={200}/></label><label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40}/></label><label className="wide">Reason / message<textarea name="message" required rows={3} maxLength={3000}/></label><button className="browser-primary" type="submit">Prepare email ↗</button><small>Opens your email app. Review and send it there.</small>{draft&&<p role="status" className="wide">Email draft requested. If your email app didn't open, email Sapramine@gmail.com.</p>}</form></>}
 {tab==="Projects"&&<><small>SELECTED WORK</small><h2>Built for real people.</h2>{[["Anuvadini Conversational AI","Multilingual IVR, self-hosted models and speech orchestration.","Python · FastAPI · vLLM · Azure Speech"],["Desi AI GenZ Keyboard","Native multilingual keyboards with translation and intelligent input.","Kotlin · Swift · TensorFlow Lite"],["Hyped Chat","Messaging, voice and video calls across languages.","Real-time messaging · Translation · Speech-to-text"]].map(([name,description,skills])=><article key={name}><h3>{name}</h3><p>{description}</p><small>{skills}</small></article>)}</>}
 {tab==="Gadgets"&&<><small>GEAR &amp; ADVENTURE</small><h2>Beyond the keyboard.</h2><p>A corner for cameras, flying perspectives and roads less travelled.</p><div className="trek-grid">{[["DJI drones","Aerial perspectives","Exploring landscapes from a different angle."],["Action cameras","Capture the adventure","Small cameras for trails, rides and moments in motion."],["Sony cameras","Through the lens","Photography, video and the craft of telling a visual story."],["Adventure bikes","Take the long way","Touring, winding roads and the freedom to explore."]].map(([name,label,description])=><article key={name}><small>{label}</small><h3>{name}</h3><p>{description}</p></article>)}</div></>}
 {tab==="About"&&<><small>HELLO, I'M MINE</small><h2>Software meets AI.</h2><p>Senior Software Development Engineer at Anuvadini Foundation (AICTE), since November 2024.</p><p>I build full-stack platforms, native mobile experiences and multilingual AI systems, from model hosting and prompting to LiveKit and WebRTC communication.</p><button className="browser-primary" onClick={()=>setTab("Contact")}>Start a conversation →</button></>}
 {tab==="India Treks"&&<><small>OUTSIDE THE CODE</small><h2>10 treks to explore in India.</h2><p>A curated collection, not an official ranking. Explore the photos and linked route guides.</p><label>Find a trek<input type="search" placeholder="Search name or region..." value={search} onChange={e=>setSearch(e.target.value)}/></label><div className="trek-grid">{treks.filter(t=>(t.name+" "+t.region).toLowerCase().includes(search.toLowerCase())).map(t=><article key={t.name}><img src={t.image} alt={t.name+" trekking landscape"} loading="lazy" decoding="async"/><h3>{t.name}</h3><p>{t.region}</p><a href={t.url} target="_blank" rel="noreferrer">Route guide ↗</a></article>)}</div>{!treks.some(t=>(t.name+" "+t.region).toLowerCase().includes(search.toLowerCase()))&&<p role="status">No matching treks. Try another name or region.</p>}</>}
 </section><footer className="macbook-chin" aria-hidden="true">MacBook Pro</footer></div>;
}


