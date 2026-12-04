import "./styles/Work.css";
import gsap from "gsap";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { smoother } from "./Navbar";
const projects = [
  {
    "name": "Anuvadini Conversational AI",
    "category": "Voice AI & IVR Platform",
    "description": "Multilingual IVR with self-hosted AI, model training, prompt engineering and speech orchestration.",
    "tools": [
      "Python",
      "FastAPI",
      "Azure Speech",
      "Prompt Engineering",
      "Model Training",
      "vLLM",
      "Next.js",
      "MongoDB",
      "WebSockets"
    ],
    "image": "ivr",
    "imageLabel": "Illustrative photo",
    "sourceLabel": "Pexels",
    "photo": "https://www.pexels.com/photo/professional-podcast-setup-with-microphone-and-headphones-38125420/",
    "links": []
  },
  {
    "name": "Desi AI GenZ Keyboard",
    "category": "Android & iOS",
    "description": "One multilingual keyboard product across Android and iOS, with translation, voice input, prediction and productivity tools.",
    "tools": [
      "Kotlin",
      "Jetpack Compose",
      "Swift",
      "SwiftUI",
      "UIKit",
      "ML Kit",
      "TensorFlow Lite",
      "Translation APIs"
    ],
    "image": "writo",
    "imageLabel": "Illustrative photo",
    "sourceLabel": "Pexels",
    "photo": "https://www.pexels.com/photo/close-up-shot-of-a-person-using-a-smartphone-7971533/",
    "links": [
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.AnuvadiniAIWritoKeyboard"
      },
      {
        "label": "App Store",
        "href": "https://apps.apple.com/in/app/desi-ai-genz-keyboard/id6754600793"
      }
    ]
  },
  {
    "name": "Hyped Chat Application",
    "category": "Android & iOS Messaging",
    "description": "A multilingual messaging application with group chats, voice and video calls, translation and speech-to-text.",
    "tools": [
      "Real-time Messaging",
      "Voice & Video Calls",
      "Multilingual Translation",
      "Speech-to-Text"
    ],
    "image": "desi-ios",
    "imageLabel": "Illustrative photo",
    "sourceLabel": "Pexels",
    "photo": "https://www.pexels.com/photo/smartphone-near-keyboard-on-white-surface-12123391/",
    "links": [
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.friendsV"
      },
      {
        "label": "App Store",
        "href": "https://apps.apple.com/in/app/hyped-messenger/id6752566807"
      }
    ]
  },
  {
    "name": "One-to-One Speech Translation",
    "category": "LiveKit & WebRTC Communication",
    "description": "LiveKit and WebRTC calling with translated captions, speech synthesis and latency-aware conversation controls.",
    "tools": [
      "LiveKit",
      "WebRTC",
      "React",
      "TypeScript",
      "FastAPI",
      "Azure Speech",
      "MongoDB"
    ],
    "image": "one2one",
    "imageLabel": "Illustrative photo",
    "sourceLabel": "Pexels",
    "photo": "https://www.pexels.com/photo/smiling-woman-video-calling-on-laptop-36766896/",
    "links": []
  },
  {
    "name": "Multilingual Voice Microservices",
    "category": "Backend & AI Infrastructure",
    "description": "A Go and Python service architecture for streaming voice, translation, model serving and session orchestration.",
    "tools": [
      "Go",
      "Python",
      "gRPC",
      "Protobuf",
      "Redis",
      "Docker",
      "vLLM",
      "IndicTrans2",
      "Prometheus",
      "Grafana"
    ],
    "image": "ivr",
    "imageLabel": "Illustrative photo",
    "sourceLabel": "Pexels",
    "photo": "https://www.pexels.com/photo/professional-podcast-setup-with-microphone-and-headphones-38125420/",
    "links": []
  },
  {
    "name": "Weather Web Application",
    "category": "Web & API Integration",
    "description": "City-based weather lookup with real-time conditions, temperatures and weather-responsive visuals.",
    "tools": [
      "JavaScript",
      "HTML",
      "CSS",
      "Fetch API",
      "OpenWeatherMap"
    ],
    "image": "weather",
    "imageLabel": "Illustrative photo",
    "sourceLabel": "Pexels",
    "photo": "https://www.pexels.com/photo/clouds-over-landscape-1101263/",
    "links": []
  },
  {
    "name": "Electricity Billing System",
    "category": "Java Desktop Application",
    "description": "A desktop application for customer records, bill calculation, payment entries and billing reports.",
    "tools": [
      "Java",
      "Swing",
      "AWT",
      "JDBC",
      "MySQL",
      "SQL"
    ],
    "image": "billing",
    "imageLabel": "Project screenshot",
    "sourceLabel": "",
    "photo": "",
    "links": []
  },
  {
    "name": "Power BI Analytics",
    "category": "Data Visualization",
    "description": "A Power BI report project focused on data exploration, dashboard design and visual reporting.",
    "tools": [
      "Power BI",
      "Data Visualization",
      "Dashboard Design"
    ],
    "image": "analytics",
    "imageLabel": "Illustrative photo",
    "sourceLabel": "Pexels",
    "photo": "https://www.pexels.com/photo/stock-trader-analyzing-market-data-on-screen-36755611/",
    "links": []
  },
  {
    "name": "System & Application Health Checks",
    "category": "Python Automation",
    "description": "Tools to monitor CPU, memory, disk and process usage, check HTTP service health and log alerts.",
    "tools": [
      "Python",
      "psutil",
      "Requests",
      "Jupyter",
      "Logging",
      "HTTP Monitoring"
    ],
    "image": "desi-android",
    "imageLabel": "Illustrative photo",
    "sourceLabel": "Pexels",
    "photo": "https://www.pexels.com/photo/person-using-keyboard-beside-phone-and-coffee-cup-2255355/",
    "links": []
  }
];

const colors = ["#493262", "#34576b", "#874153", "#305b53", "#404369", "#936a38", "#754b3a", "#4d587c", "#496044"];
// Shelf geometry adapted from the user-supplied Cue 3D book carousel.
const WIDTH = 272, SPINE = 58, GAP = 38;
const ease = (t:number) => t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const projectNotes = [
 "Conversations cross languages. This platform brings voice input, hosted AI and speech orchestration together for multilingual IVR experiences.",
 "A familiar place to type, with more ways to express yourself. Translation, voice input and prediction sit alongside native keyboard experiences on Android and iOS.",
 "Keeping people connected across languages. Group messaging, voice and video calls are brought together with translation and speech-to-text.",
 "Live conversation needs more than a connection. This calling experience combines LiveKit and WebRTC with translated captions, synthesized speech and conversation controls.",
 "Behind the conversation is a collection of focused services: streaming voice, translation, model serving and session orchestration, built across Go and Python.",
 "A simple question: what's the weather like there? City search connects to live weather data, with visuals that respond to the conditions.",
 "From customer records to the final bill. A Java desktop application for bill calculation, payment entries and billing reports, backed by a relational database.",
 "Making data easier to read. This report project brings exploration, dashboard design and visual reporting together in Power BI.",
 "Keeping an eye on the systems behind the apps. These Python tools check resource usage and HTTP service health, then log alerts for investigation.",
];
const Work = () => {
 const section=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null),lastBook=useRef<HTMLButtonElement|null>(null);
 const [position,setPosition]=useState(0),[reading,setReading]=useState<number|null>(null),[closing,setClosing]=useState(false);
 const timer=useRef<number>();
 const handoff=useRef(false),handoffTimer=useRef<number>();
 const carousel=useRef({value:0}),target=useRef(0),navigate=useRef<(direction:number)=>void>();
 const wrapped=((position%projects.length)+projects.length)%projects.length;
 const active=Math.round(wrapped)%projects.length;
 const animateTo=(value:number)=>{target.current=Math.round(value);gsap.to(carousel.current,{value:target.current,duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:.65,ease:"power2.inOut",overwrite:true,onUpdate:()=>setPosition(carousel.current.value)});};
 navigate.current=direction=>{
  if(handoff.current)return;
  const current=((Math.round(target.current)%projects.length)+projects.length)%projects.length;
  if(direction>0&&current===projects.length-1){if(!gsap.isTweening(carousel.current))continueToResearch();return;}
  animateTo(target.current+direction);
 };
 useEffect(()=>{
  const scene=section.current!.querySelector<HTMLElement>(".library-scene")!;
  let last=0,total=0,touchX=0,touchY=0;
  const wheel=(event:WheelEvent)=>{
   if(handoff.current)return;
   const direction=Math.sign(Math.abs(event.deltaY)>=Math.abs(event.deltaX)?event.deltaY:event.deltaX);
   const current=((Math.round(target.current)%projects.length)+projects.length)%projects.length;
   if(direction<0&&current===0)return;
   event.preventDefault();event.stopPropagation();total+=Math.abs(event.deltaY)>=Math.abs(event.deltaX)?event.deltaY:event.deltaX;
   const now=performance.now();if(Math.abs(total)>35&&now-last>170){navigate.current?.(Math.sign(total));total=0;last=now;}
  };
  const touchStart=(event:TouchEvent)=>{touchX=event.touches[0].clientX;touchY=event.touches[0].clientY;};
  const touchMove=(event:TouchEvent)=>{if(Math.max(Math.abs(event.touches[0].clientX-touchX),Math.abs(event.touches[0].clientY-touchY))>12){event.preventDefault();event.stopPropagation();}};
  const touchEnd=(event:TouchEvent)=>{const dx=touchX-event.changedTouches[0].clientX,dy=touchY-event.changedTouches[0].clientY;const delta=Math.abs(dx)>Math.abs(dy)?dx:dy;if(Math.abs(delta)>35)navigate.current?.(Math.sign(delta));};
  scene.addEventListener("wheel",wheel,{passive:false});scene.addEventListener("touchstart",touchStart,{passive:true});scene.addEventListener("touchmove",touchMove,{passive:false});scene.addEventListener("touchend",touchEnd);
  return()=>{clearTimeout(timer.current);clearTimeout(handoffTimer.current);gsap.killTweensOf(carousel.current);scene.removeEventListener("wheel",wheel);scene.removeEventListener("touchstart",touchStart);scene.removeEventListener("touchmove",touchMove);scene.removeEventListener("touchend",touchEnd);};
 },[]);

 useEffect(()=>{
  if(reading===null)return;
  const wasPaused=smoother?.paused();
  smoother?.paused(true);dialog.current?.showModal();
  return()=>{dialog.current?.close();if(!wasPaused)smoother?.paused(false);};
 },[reading]);
 const select=(index:number)=>{
  const i=((index%projects.length)+projects.length)%projects.length;
  let delta=i-active;if(delta>projects.length/2)delta-=projects.length;if(delta< -projects.length/2)delta+=projects.length;
  animateTo(Math.round(carousel.current.value)+delta);
 };
 const continueToResearch=()=>{
  const research=document.querySelector<HTMLElement>("#research");
  if(!research||!smoother||handoff.current)return;
  handoff.current=true;
  // One scroll owner: ScrollSmoother animates its own native target and releases the pin.
  gsap.killTweensOf(smoother);
  smoother.scrollTo(research,true,"top top");
  handoffTimer.current=window.setTimeout(()=>{handoff.current=false;},smoother.smooth()*1000+200);
 };
 const close=()=>{
  if(closing)return;setClosing(true);
  timer.current=window.setTimeout(()=>{setReading(null);setClosing(false);lastBook.current?.focus({preventScroll:true});},matchMedia("(prefers-reduced-motion: reduce)").matches?0:380);
 };
 let left=0;
 const ordered=projects.map((_,i)=>{let distance=i-wrapped;if(distance>projects.length/2)distance-=projects.length;if(distance< -projects.length/2)distance+=projects.length;return {i,distance};}).sort((a,b)=>a.distance-b.distance);
 const slots=ordered.map(({i,distance})=>{const openness=ease(Math.max(0,1-Math.abs(distance)));const width=SPINE+openness*(WIDTH-SPINE);const x=left;left+=width+GAP;return {i,distance,x,width,openness};});
 const before=[...slots].reverse().find(slot=>slot.distance<=0)!,after=slots.find(slot=>slot.distance>=0)!;
 const fraction=after===before?0:-before.distance/(after.distance-before.distance);
 const center=(before.x+before.width/2)*(1-fraction)+(after.x+after.width/2)*fraction;
 const layout=projects.map((_,i)=>slots.find(slot=>slot.i===i)!);
 const book=reading!==null?projects[reading]:null;
 return <div ref={section} className="work-section project-library" id="work">
  <header className="library-heading section-container"><div><p className="library-kicker">THE PROJECT COLLECTION</p><h2>My <span>Work</span></h2></div><p className="library-instruction">Scroll to browse.<br/>Tap the middle book to read.</p></header>
  <div className="library-scene" role="region" aria-label="Project book carousel" onKeyDown={e=>{if(e.target instanceof HTMLAnchorElement)return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();select(active+(e.key==="ArrowRight"?1:-1));}}}>
   <div className="library-track">{projects.map((project,i)=>{
    const {x,openness}=layout[i],selected=active===i;
    return <button key={project.name} type="button" className={`project-book-wrapper${selected?" selected-book":""}`} style={{"--book-color":colors[i],zIndex:100-Math.abs(i-active),transform:`translateX(${x-center+(1-openness)*SPINE/2}px) translateZ(${openness*45}px)`} as CSSProperties} data-book-index={i} aria-label={`${selected?"Read":"Select"} ${project.name}`} aria-haspopup="dialog" aria-expanded={reading===i} data-cursor="disable" onClick={e=>{if(selected){lastBook.current=e.currentTarget;setReading(i);}else select(i);}}>
     <span className="project-book" style={{transform:`rotateY(${(1-openness)*90}deg)`}}>
      <span className="project-cover" style={{opacity:openness,pointerEvents:openness>.7?"auto":"none"}}><span className="cover-binding"/><span className="cover-volume">MINE / SELECTED WORK　{String(i+1).padStart(2,"0")}</span><span className="cover-category">{project.category}</span><strong>{project.name}</strong><span className="cover-photo"><img src={`/images/projects/${project.image}.jpg`} alt="" loading="lazy" decoding="async"/></span><span className="cover-description">{project.description}</span><span className="cover-edition" aria-hidden="true">{String(i+1).padStart(2,"0")}</span><span className="cover-read">A PROJECT BY MINE　↗</span></span>
      <span className="project-spine"><span>{project.name}</span></span><span className="project-page-edge"/><span className="project-book-top"/>
     </span>
    </button>;
   })}</div>
  </div>
  <footer className="library-footer section-container"><button type="button" onClick={()=>select(active-1)} aria-label="Previous project">←</button><div className="library-current" aria-live="polite"><span>{String(active+1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")}</span><strong>{projects[active].name}</strong></div><button type="button" onClick={()=>select(active+1)} aria-label="Next project">→</button><button className="library-continue" onClick={continueToResearch}>Continue to research ↓</button><div className="library-progress"><i style={{width:`${wrapped/(projects.length-1)*100}%`}}/></div></footer>
  {book&&createPortal(<dialog ref={dialog} className={`project-reader${closing?" reader-closing":""}`} aria-label={`${book.name} project book`} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}}>
   <button className="reader-close" type="button" onClick={close} aria-label="Close project book" data-cursor="disable">× <span>Close book</span></button>
   <div className="paper-spread" style={{"--book-color":colors[reading!]} as CSSProperties}>
    <article className="paper-page paper-left"><header><span>MINE'S PROJECT JOURNAL</span><span>VOL. {String(reading!+1).padStart(2,"0")}</span></header><small className="paper-category">{book.category}</small><h2>{book.name}</h2><p>{projectNotes[reading!]}</p><figure className="paper-photo"><img src={`/images/projects/${book.image}.jpg`} alt={book.imageLabel==="Project screenshot"?`${book.name} screenshot`:`${book.name} illustrative photograph`}/></figure><span className="paper-number">01 / The idea</span></article>
    <article className="paper-page paper-right"><header><span>NOTES FROM THE BUILD</span><span>↗</span></header><h3>The tools behind it.</h3><p className="paper-description">{book.description}</p><ul className="paper-tools" aria-label={`${book.name} skills`}>{book.tools.map(tool=><li key={tool}>{tool}</li>)}</ul><div className="paper-note"><span>From my desk</span><p>{reading===0?"Voice, models & language — connected.":reading===1?"Two platforms. One keyboard experience.":reading===2?"Less distance. More conversation.":reading===3?"Real-time, across languages.":"Built with curiosity. Made to be useful."}</p></div>{book.links.length>0&&<div className="paper-links">{book.links.map(link=><a href={link.href} key={link.href} target="_blank" rel="noreferrer" data-cursor="disable">{link.label} ↗</a>)}</div>}<div className="paper-signature">— Mine</div><span className="paper-number">02 / The build</span></article>
   </div>
  </dialog>,document.body)}
 </div>;
};
export default Work;









