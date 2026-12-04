import { useId, useLayoutEffect, useRef, type CSSProperties } from "react";
import words, { type GreetingWord } from "./heroGreetingPaths";
import hello from "./heroHello.json";
export const heroGreetings:GreetingWord[]=[hello,words.namaste,words.ciao,words.hola,words.bonjour,words.hallo,words.ola,words.japanese,words.korean,words.arabic];
export default function HeroGreeting({index,playing}:{index:number;playing:boolean}) {
 const id=useId().replace(/:/g,"");
 const svg=useRef<SVGSVGElement>(null),ink=useRef<SVGGElement>(null);
 const word=heroGreetings[index];
 useLayoutEffect(()=>{
  const bounds=ink.current?.getBBox();if(!bounds||!svg.current)return;
  const padding=word.lang==="en"?14:8;
  const width=bounds.width+padding*2,height=bounds.height+padding*2;
  svg.current.setAttribute("viewBox",`${bounds.x-padding} ${bounds.y-padding} ${width} ${height}`);
  svg.current.style.setProperty("--word-ratio",String(width/height));
 },[index]);
 const total=word.strokes.length;
 return <svg ref={svg} key={word.lang} className={`hero-pen-word${playing?" pen-playing":""}`} viewBox={word.viewBox} role="img" aria-label={word.label} lang={word.lang}>
  <defs><linearGradient id={`glass-${id}`} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="#ffffff"/><stop offset=".32" stopColor="#e9d9ff"/><stop offset=".57" stopColor="#ad90d4"/><stop offset=".72" stopColor="#f7edff"/><stop offset="1" stopColor="#bca1df"/></linearGradient></defs>
  <g ref={ink} fill="none" stroke={`url(#glass-${id})`} strokeWidth={word.lang==="en"?13:6} strokeLinecap="round" strokeLinejoin="round">
   {word.strokes.map((stroke,i)=><path key={i} d={stroke.d} transform={stroke.transform} pathLength={1} style={{"--pen-delay":`${i*2.45/total}s`,"--pen-time":`${word.lang==="en"?(i===0?.6:2):Math.max(.18,2.65/total)}s` } as CSSProperties}/>)}
  </g>
 </svg>;
}


