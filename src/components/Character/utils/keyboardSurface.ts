import * as THREE from "three";
import { MAC_ROWS } from "../keyboardLayout";
export const KEYBOARD_HEIGHT=9.095;
export const keyboardCorners=[new THREE.Vector3(2.58,KEYBOARD_HEIGHT,4.75),new THREE.Vector3(-2.58,KEYBOARD_HEIGHT,4.75),new THREE.Vector3(-2.58,KEYBOARD_HEIGHT,2.35),new THREE.Vector3(2.58,KEYBOARD_HEIGHT,2.35)];
export default function keyboardSurface(character: THREE.Object3D) {
 const canvas=document.createElement("canvas");canvas.width=1120;canvas.height=420;
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
 const geometry=new THREE.BufferGeometry();geometry.setAttribute("position",new THREE.Float32BufferAttribute(keyboardCorners.flatMap(p=>p.toArray()),3));geometry.setAttribute("uv",new THREE.Float32BufferAttribute([0,1,1,1,1,0,0,0],2));geometry.setIndex([0,1,2,0,2,3]);geometry.computeVertexNormals();
 const preview=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({map:texture,side:THREE.DoubleSide,toneMapped:false}));
 const cutout=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({color:0,blending:THREE.NoBlending,opacity:0,side:THREE.DoubleSide,depthWrite:true}));cutout.renderOrder=-1;cutout.visible=false;
 preview.name="MacKeyboardPreview";cutout.name="InteractiveKeyboardCutout";character.add(preview,cutout);
 const old=character.getObjectByName("Keyboard");if(old)old.visible=false;
 const setTheme=(theme:"dark"|"light")=>{
  const ctx=canvas.getContext("2d")!,dark=theme==="dark";ctx.clearRect(0,0,1120,420);
  const body=ctx.createLinearGradient(0,0,0,420);body.addColorStop(0,dark?"#2c2c2e":"#ececef");body.addColorStop(1,dark?"#1d1d1f":"#d9d9de");ctx.fillStyle=body;ctx.beginPath();ctx.roundRect(0,0,1120,420,18);ctx.fill();
  const normalHeight=(420-36-40)/5.7;let y=18;
  MAC_ROWS.forEach((row,r)=>{const height=r===0?normalHeight*.7:normalHeight;const gaps=row.filter(k=>k.groupGap).length*10;const unit=(1084-(row.length-1)*8-gaps)/row.reduce((sum,k)=>sum+k.width,0);let x=18;
   row.forEach(key=>{if(key.groupGap)x+=10;const w=key.width*unit;ctx.fillStyle=dark?"#111113":"#bfc0c6";ctx.beginPath();ctx.roundRect(x,y+4,w,height,7);ctx.fill();const face=ctx.createLinearGradient(0,y,0,y+height);face.addColorStop(0,dark?"#3a3a3c":"#ffffff");face.addColorStop(1,dark?"#2f2f31":"#f4f4f6");ctx.fillStyle=face;ctx.beginPath();ctx.roundRect(x,y,w,height-2,7);ctx.fill();ctx.fillStyle=dark?"#f5f5f7":"#1d1d1f";ctx.textAlign="center";ctx.textBaseline="middle";ctx.font=`500 ${r===0||key.label.length>1?14:22}px system-ui`;if(key.sub){ctx.font="13px system-ui";ctx.fillText(key.sub,x+w/2,y+height*.28);ctx.font="20px system-ui";ctx.fillText(key.label,x+w/2,y+height*.67);}else ctx.fillText(key.label,x+w/2,y+height*.5);x+=w+8;});y+=height+8;});texture.needsUpdate=true;
 };
 setTheme("dark");return {preview,cutout,setTheme};
}

