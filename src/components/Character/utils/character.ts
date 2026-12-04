import * as THREE from "three";
import { DRACOLoader, GLTFLoader } from "three-stdlib";
import styleCharacter from "./styleCharacter";

export function disposeModel(root: THREE.Object3D) {
  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.geometry || !mesh.material) return;
    mesh.geometry.dispose();
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const material of materials) {
      for (const value of Object.values(material)) {
        if (value instanceof THREE.Texture) value.dispose();
      }
      material.dispose();
    }
  });
}

export default function setCharacter(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.PerspectiveCamera) {
  const loadCharacter = async (isCancelled: () => boolean) => {
    const draco = new DRACOLoader().setDecoderPath("/draco/").setWorkerLimit(1);
    try {
      // The repository already supplies this GLB; use normal browser caching.
      const gltf = await new GLTFLoader().setDRACOLoader(draco).loadAsync("/models/character.glb");
      if (isCancelled()) { disposeModel(gltf.scene); return null; }
      styleCharacter(gltf.scene);
      // The intro moves the skinned brows outside their cached bounds; keep them visible during close-ups.
      const eyebrows = gltf.scene.getObjectByName("Eyebrow");
      if (eyebrows) eyebrows.frustumCulled = false;
      await renderer.compileAsync(gltf.scene, camera, scene);
      if (isCancelled()) { disposeModel(gltf.scene); return null; }
      gltf.scene.getObjectByName("footR")!.position.y = 3.36;
      gltf.scene.getObjectByName("footL")!.position.y = 3.36;
      return gltf;
    } finally {
      draco.dispose();
    }
  };
  return { loadCharacter };
}

