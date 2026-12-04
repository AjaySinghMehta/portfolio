import * as THREE from "three";
import gsap from "gsap";
import { smoother } from "../../Navbar";
import projectedSurface from "./projectedSurface";
import keyboardSurface, { keyboardCorners } from "./keyboardSurface";

export default function computerInteraction(camera: THREE.PerspectiveCamera, character: THREE.Object3D, container: HTMLElement, button: HTMLButtonElement, reveal: (host: HTMLElement, keyboardHost: HTMLElement) => void) {
 const monitor=character.getObjectByName("Plane004")!;
 let screen: THREE.Mesh | undefined, housing: THREE.Mesh | undefined;
 monitor.traverse(o=>{const m=o as THREE.Mesh;if((m.material as THREE.Material)?.name==="Material.028")screen=m;if((m.material as THREE.Material)?.name==="Material.027")housing=m;});
 // Reuse the rigged keyboard and hands; only the lid and palm rest need simple geometry.
 screen!.geometry=screen!.geometry.clone();screen!.geometry.translate(0,-1.1,0);screen!.geometry.computeBoundingBox();
 housing!.visible=false;
 const oldGlow=character.getObjectByName("screenlight");if(oldGlow)oldGlow.visible=false;
 const metal=new THREE.MeshStandardMaterial({color:"#999da5",metalness:.65,roughness:.42});
 const bezel=new THREE.MeshStandardMaterial({color:"#17191c",metalness:.3,roughness:.5});
 const hardware=new THREE.Group();character.add(hardware);
 const lid=new THREE.Group();monitor.add(lid);
 function box(parent: THREE.Group,size:number[],position:number[],material:THREE.Material){const mesh=new THREE.Mesh(new THREE.BoxGeometry(...size as [number,number,number]),material);mesh.position.fromArray(position);parent.add(mesh);}
 box(lid,[5.58,3.06,.14],[0,1.577,-.17],bezel);
 // Display sits just in front of the lid on the character-facing side.
 box(hardware,[5.65,.13,4],[0,9.01,3.1],metal);
 box(hardware,[1.65,.012,.85],[0,9.083,1.85],new THREE.MeshStandardMaterial({color:"#858a93",metalness:.5,roughness:.5}));
 character.traverse(o=>{const mesh=o as THREE.Mesh;if(!mesh.material||Array.isArray(mesh.material))return;const material=mesh.material as THREE.MeshStandardMaterial;if(material.name==="Material.025")material.color.set("#27292e");if(material.name==="Material.026")material.color.set("#353238");});
 const keyboard=character.getObjectByName("Keyboard") as THREE.Mesh;
 if(keyboard?.material){keyboard.material=(keyboard.material as THREE.MeshStandardMaterial).clone();(keyboard.material as THREE.MeshStandardMaterial).color.set("#777d87");}
 const host=document.createElement("div");host.className="physical-display";host.style.width="1120px";host.style.height="598px";host.style.backfaceVisibility="hidden";
 const layer=document.createElement("div");layer.className="computer-css-layer";layer.appendChild(host);container.appendChild(layer);
 host.style.position="absolute";host.style.transformOrigin="0 0";
 const keyboardLayer=document.createElement("div");keyboardLayer.className="computer-keyboard-layer";
 const keyboardHost=document.createElement("div");keyboardHost.className="physical-keyboard";keyboardLayer.appendChild(keyboardHost);container.appendChild(keyboardLayer);
 const keys=keyboardSurface(character);
 const corners=[new THREE.Vector3(2.6465,2.9897,-.252),new THREE.Vector3(-2.6465,2.9897,-.252),new THREE.Vector3(-2.6465,.1643,-.252),new THREE.Vector3(2.6465,.1643,-.252)];
 // Clear only the display pixels in WebGL, leaving foreground hands and bezels in front of the DOM.
 const displayGeometry=new THREE.BufferGeometry();
 displayGeometry.setAttribute("position",new THREE.Float32BufferAttribute(corners.flatMap(corner=>corner.toArray()),3));
 displayGeometry.setIndex([0,1,2,0,2,3]);
 const displayCutout=new THREE.Mesh(displayGeometry,new THREE.MeshBasicMaterial({color:0,blending:THREE.NoBlending,opacity:0,depthWrite:true,side:THREE.DoubleSide,toneMapped:false}));
 displayCutout.name="ComputerDisplayCutout";displayCutout.renderOrder=-1;displayCutout.visible=false;monitor.add(displayCutout);
 const renderScreen=projectedSurface(host,corners,monitor,camera,container,1120,598);
 const renderKeyboard=projectedSurface(keyboardHost,keyboardCorners,character,camera,container,1120,420);
 const setTheme=(theme:"dark"|"light")=>{keys.setTheme(theme);metal.color.set(theme==="dark"?"#777c87":"#c9cbd1");};
 const target=new THREE.Vector3(), projected=new THREE.Vector3(), look=new THREE.Vector3();
 let active=false,opened=false,displayOn=false,tween:gsap.core.Tween|gsap.core.Timeline|undefined;
 let savedPosition=camera.position.clone(),savedRotation=camera.quaternion.clone(),savedFov=camera.fov,savedX=0;
 const world=(x:number,y:number,z:number)=>character.localToWorld(new THREE.Vector3(x,y,z));
 const update=()=>{
  const shown=((housing!.material as THREE.MeshStandardMaterial).opacity||0)>.9;
  hardware.visible=lid.visible=shown;
  keys.preview.visible=shown&&!opened;keys.cutout.visible=shown&&opened;
  displayCutout.visible=shown&&displayOn;screen!.visible=!displayOn;
  if(active){button.style.display="none";if(displayOn)renderScreen();if(opened)renderKeyboard();return;}
  if(!shown){button.style.display="none";return;}
  target.copy(world(0,10.6,4.87));projected.copy(target).project(camera);
  const r=container.getBoundingClientRect(),x=r.left+(projected.x+1)*r.width/2,y=r.top+(1-projected.y)*r.height/2;
  button.style.display=projected.z<1&&y>90&&y<innerHeight-40&&x>30&&x<innerWidth-30?"block":"none";
  button.style.left=`${x}px`;button.style.top=`${y}px`;
 };
 const setBackgroundInert=(value:boolean)=>document.querySelectorAll<HTMLElement>("#smooth-wrapper,.header,.icons-section").forEach(el=>{el.inert=value;});
 const open=()=>{
  if(active)return;active=true;displayOn=true;button.style.display="none";smoother?.paused(true);
  layer.style.visibility="visible";reveal(host,keyboardHost);
  savedPosition=camera.position.clone();savedRotation=camera.quaternion.clone();savedFov=camera.fov;savedX=Number(gsap.getProperty(container,"x"));
  document.body.classList.add("computer-mode");setBackgroundInert(true);
  gsap.to(container,{x:0,duration:1});
  const eyes=world(0,13.25,.65),eyeView=world(0,13.35,9.5),seatView=world(1.75,12.2,0.35),deskLook=world(0,10.55,4.2);
  const initialLook=camera.getWorldDirection(new THREE.Vector3()).multiplyScalar(savedPosition.distanceTo(eyes)).add(savedPosition);
  const first=new THREE.QuadraticBezierCurve3(savedPosition,savedPosition.clone().lerp(eyeView,.5),eyeView);
  const second=new THREE.CubicBezierCurve3(eyeView,world(4,12.5,5),world(2.8,11.8,0),seatView);
  const state={t:0};
  const finish=()=>{opened=true;keyboardLayer.style.visibility="visible";};
  if(matchMedia("(prefers-reduced-motion: reduce)").matches){camera.position.copy(seatView);camera.fov=60;camera.updateProjectionMatrix();camera.lookAt(deskLook);finish();return;}
  tween=gsap.timeline().to(state,{t:1,duration:1.6,ease:"power2.inOut",onUpdate:()=>{first.getPoint(state.t,camera.position);camera.lookAt(look.copy(initialLook).lerp(eyes,state.t));camera.fov=THREE.MathUtils.lerp(savedFov,27,state.t);camera.updateProjectionMatrix();}})
   .to(state,{t:0,duration:2.4,ease:"power2.inOut",onUpdate:()=>{const t=1-state.t;second.getPoint(t,camera.position);camera.lookAt(look.copy(eyes).lerp(deskLook,THREE.MathUtils.smoothstep(t,0,.9)));camera.fov=THREE.MathUtils.lerp(27,60,t);camera.updateProjectionMatrix();},onComplete:finish},">0.25");
 };
 const close=()=>{
  tween?.kill();opened=false;displayOn=false;layer.style.visibility="hidden";keyboardLayer.style.visibility="hidden";
  const position=camera.position.clone(),rotation=camera.quaternion.clone(),fov=camera.fov,state={t:0};
  gsap.to(container,{x:savedX,duration:.9});
  tween=gsap.to(state,{t:1,duration:matchMedia("(prefers-reduced-motion: reduce)").matches?0:.9,ease:"power2.inOut",onUpdate:()=>{camera.position.lerpVectors(position,savedPosition,state.t);camera.quaternion.slerpQuaternions(rotation,savedRotation,state.t);camera.fov=THREE.MathUtils.lerp(fov,savedFov,state.t);camera.updateProjectionMatrix();},onComplete:()=>{active=false;document.body.classList.remove("computer-mode");setBackgroundInert(false);button.style.display="block";smoother?.paused(false);button.focus({preventScroll:true});}});
 };
 button.addEventListener("click",open);
 return {update,close,setTheme,isActive:()=>active,dispose:()=>{tween?.kill();gsap.killTweensOf(container);button.removeEventListener("click",open);layer.remove();keyboardLayer.remove();document.body.classList.remove("computer-mode");setBackgroundInert(false);if(active)smoother?.paused(false);}};
}





