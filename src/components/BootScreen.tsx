import { useEffect, useRef, useState } from "react";
import MorphEntry from "./MorphEntry";
import "./styles/BootScreen.css";
export default function BootScreen({ready,onReveal,onEnter}:{ready:boolean;onReveal:()=>void;onEnter:()=>void}) {
 const [expanding,setExpanding]=useState(false);
 const started=useRef(false),timer=useRef<number>();
 const reveal=async()=>{
  if(started.current)return;started.current=true;
  const {initialFX}=await import("./utils/initialFX");initialFX();onReveal();setExpanding(true);
  timer.current=window.setTimeout(onEnter,matchMedia("(prefers-reduced-motion: reduce)").matches?160:1100);
 };
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 return <section className={`entry-screen${expanding?" entry-expanding":""}`} aria-label="Enter Mine's portfolio">
  <header className="entry-brand"><span>MINE<span className="entry-brand-dot">.</span></span><small>SOFTWARE DEVELOPMENT / AI ENGINEERING</small></header>
  <div className="entry-intro"><p>A little thought.<br/>A world of possibilities.</p><span>Welcome to my portfolio.</span></div>
  <MorphEntry ready={ready} speed={1.5} minThinkMs={1000} onSubmit={()=>"Software, AI & a little curiosity."} onComplete={reveal}/>
  <footer className="entry-footer"><span>{ready?"Click the arrow or press Enter to begin.":"Preparing the scene…"}</span></footer>
 </section>;
}

