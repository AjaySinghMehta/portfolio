import * as THREE from "three";
import addSmile from "./addSmile";

export default function styleCharacter(character: THREE.Object3D) {
  for (const [name, color] of [["BODYSHIRT", "#c65f65"], ["Pant", "#587da5"], ["Plane007", "#d5a17d"], ["Ear001", "#d5a17d"], ["Neck", "#d5a17d"], ["Hand", "#d5a17d"]]) {
    const mesh = character.getObjectByName(name) as THREE.Mesh | undefined;
    if (!mesh?.isMesh || Array.isArray(mesh.material)) continue;
    const material = (mesh.material as THREE.MeshStandardMaterial).clone();
    material.color.set(color);
    mesh.material = material;
  }
  addSmile(character);
}
