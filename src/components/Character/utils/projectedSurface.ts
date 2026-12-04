import * as THREE from "three";

// Fit an editable DOM surface to the same four corners rendered by the 3D camera.
export default function projectedSurface(host: HTMLElement, corners: THREE.Vector3[], anchor: THREE.Object3D, camera: THREE.Camera, container: HTMLElement, width: number, height: number) {
 const pixels=corners.map(()=>new THREE.Vector3());
 return ()=>{
  camera.updateMatrixWorld();anchor.updateWorldMatrix(true,false);
  const parent=container.getBoundingClientRect();
  const r=(container.querySelector("canvas")||container).getBoundingClientRect();
  corners.forEach((p,i)=>{pixels[i].copy(p).applyMatrix4(anchor.matrixWorld).project(camera);pixels[i].set((pixels[i].x+1)*r.width/2+r.left-parent.left,(1-pixels[i].y)*r.height/2+r.top-parent.top,0);});
  const [p0,p1,p2,p3]=pixels;
  const dx1=p1.x-p2.x,dx2=p3.x-p2.x,dx3=p0.x-p1.x+p2.x-p3.x;
  const dy1=p1.y-p2.y,dy2=p3.y-p2.y,dy3=p0.y-p1.y+p2.y-p3.y;
  const determinant=dx1*dy2-dx2*dy1;if(Math.abs(determinant)<.001)return;
  const g=(dx3*dy2-dx2*dy3)/determinant,h=(dx1*dy3-dx3*dy1)/determinant;
  const a=p1.x-p0.x+g*p1.x,b=p3.x-p0.x+h*p3.x,d=p1.y-p0.y+g*p1.y,e=p3.y-p0.y+h*p3.y;
  host.style.transform=`matrix3d(${a/width},${d/width},0,${g/width},${b/height},${e/height},0,${h/height},0,0,1,0,${p0.x},${p0.y},0,1)`;
 };
}

