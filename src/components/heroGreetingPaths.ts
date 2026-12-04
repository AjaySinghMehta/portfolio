export type GreetingStroke = {d:string;transform?:string};
export type GreetingWord = {label:string;lang:string;viewBox:string;strokes:GreetingStroke[]};
// Center-line pen strokes, rather than text outlines or a typewriter reveal.
const letters:Record<string,string[]>={
 a:["M58 48C43 30 12 45 10 73C7 99 31 110 49 89L59 51L48 94Q48 111 74 96"],
 b:["M10 98Q20 33 29 14Q42 -8 42 15Q36 46 14 66C54 32 69 54 58 80Q43 111 15 96L74 94"],
 c:["M61 52C48 31 15 43 11 70C5 102 35 113 74 94"],
 e:["M7 77Q59 68 50 48Q31 30 14 62C-5 105 38 115 74 94"],
 h:["M8 101L31 13Q39 -5 45 8Q50 24 21 58L8 101Q33 42 52 48Q66 53 51 88Q46 108 74 94"],
 i:["M29 48L18 87Q14 108 56 94","M34 19L35 18"],
 j:["M40 48L20 125Q12 151 0 137Q-9 122 25 105L65 94","M46 19L47 18"],
 l:["M7 95Q58 38 47 10Q37 -7 29 19C9 77 9 113 66 94"],
 m:["M5 99L18 50L8 94Q33 39 44 49Q51 56 36 96Q63 39 73 50Q81 58 67 91Q65 108 95 94"],
 n:["M6 99L20 49L10 94Q38 40 53 51Q62 57 50 88Q45 109 77 94"],
 o:["M49 44C15 33 -1 78 15 96C36 122 72 69 54 48Q43 39 43 58Q47 80 77 63"],
 r:["M5 99L20 48Q28 72 42 46Q53 38 52 53Q44 73 68 69"],
 s:["M58 47Q40 29 24 53Q14 69 40 79Q65 91 38 103Q17 114 5 99L75 94"],
 t:["M44 15L22 84Q15 115 76 94","M9 45L65 42"],
 u:["M22 47L10 80Q4 109 26 102Q47 95 62 48L49 88Q47 109 77 94"],
};
function latin(label:string,lang:string):GreetingWord {
 let x=12;const strokes:GreetingStroke[]=[];
 for(const letter of label.toLowerCase()){
  const base=letter.normalize("NFD")[0];
  for(const d of letters[base]||[])strokes.push({d,transform:`translate(${x} 15)`});
  if(letter==="á")strokes.push({d:"M32 25L51 7",transform:`translate(${x} 15)`});
  x+=base==="m"?88:base==="i"?48:base==="l"?56:70;
 }
 return {label,lang,viewBox:`0 0 ${x+18} 175`,strokes};
}
const japanese=[
 ["M19 29Q53 19 84 27","M23 74Q4 103 80 95"],
 ["M11 100Q41 22 53 11Q25 76 41 69Q63 54 57 87Q63 115 91 69"],
 ["M17 10Q5 62 17 103L28 81","M47 34Q63 27 88 31","M46 78Q40 103 89 94"],
 ["M11 36Q50 34 87 25","M51 8L31 66Q79 37 83 74Q92 103 39 106"],
 ["M17 9Q4 62 17 105L28 84","M41 40L91 33","M72 10L72 85Q61 115 41 91Q24 67 62 76Q79 80 96 97"],
];
const korean=[
 ["M24 25a20 20 0 1 0 40 0a20 20 0 1 0 -40 0","M91 7V67M91 34H109","M21 77V111H102"],
 ["M16 13V55H53","M87 8V57M68 24H87M68 43H87","M35 89a23 20 0 1 0 46 0a23 20 0 1 0 -46 0"],
 ["M25 10H59M12 26H73","M25 51a19 17 0 1 0 38 0a19 17 0 1 0 -38 0","M91 10V110M91 52H111"],
 ["M38 15Q37 46 12 73M37 34L62 73","M83 10V108M63 45H83M106 10V108"],
 ["M30 38a25 23 0 1 0 50 0a25 23 0 1 0 -50 0","M36 79V109M73 79V109M13 110H99"],
];
const words:Record<string,GreetingWord>={
 namaste:latin("Namaste","hi-Latn"),ciao:latin("Ciao","it"),hola:latin("Hola","es"),bonjour:latin("Bonjour","fr"),hallo:latin("Hallo","de"),ola:latin("Olá","pt"),
 japanese:{label:"こんにちは",lang:"ja",viewBox:"0 0 600 145",strokes:japanese.flatMap((paths,i)=>paths.map(d=>({d,transform:`translate(${i*118+8} 12)`})))},
 korean:{label:"안녕하세요",lang:"ko",viewBox:"0 0 640 150",strokes:korean.flatMap((paths,i)=>paths.map(d=>({d,transform:`translate(${i*125+5} 12)`})))},
 arabic:{label:"مرحبا",lang:"ar",viewBox:"0 0 430 155",strokes:[{d:"M410 82Q381 83 378 64Q379 43 397 55Q413 69 383 84Q365 91 345 79"},{d:"M348 75Q333 116 304 121"},{d:"M302 76Q279 49 257 63Q240 74 269 80Q294 84 269 95Q243 108 206 88Q179 77 162 89Q137 106 118 83"},{d:"M169 124L170 125"},{d:"M117 81Q101 104 85 93Q75 80 79 23"}]},
};
export default words;
