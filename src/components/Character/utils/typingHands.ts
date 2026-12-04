import * as THREE from "three";
import { KEYBOARD_HEIGHT } from "./keyboardSurface";

export type Finger = "pinky" | "ring" | "middle" | "index" | "thumb";
export type KeyMotion = { code: string; down: boolean; x?: number; y?: number; thumb?: "L" | "R" };
const assignments: Record<string, ["L" | "R", Finger]> = {};
function assign(side: "L" | "R", finger: Finger, codes: string) {
  codes.split(" ").forEach(code => { assignments[code] = [side, finger]; });
}
assign("L", "pinky", "Backquote Digit1 KeyQ KeyA KeyZ Tab CapsLock ShiftLeft ControlLeft Escape F1 F2 Fn");
assign("L", "ring", "Digit2 KeyW KeyS KeyX F3");
assign("L", "middle", "Digit3 KeyE KeyD KeyC F4");
assign("L", "index", "Digit4 Digit5 KeyR KeyT KeyF KeyG KeyV KeyB F5 F6");
assign("R", "index", "Digit6 Digit7 KeyY KeyU KeyH KeyJ KeyN KeyM F7 F8 ArrowLeft");
assign("R", "middle", "Digit8 KeyI KeyK Comma F9");
assign("R", "ring", "Digit9 KeyO KeyL Period F10 ArrowRight");
assign("R", "pinky", "Digit0 Minus Equal KeyP BracketLeft BracketRight Backslash Semicolon Quote Slash Enter Backspace ShiftRight F11 F12");
assign("L", "thumb", "AltLeft MetaLeft");
assign("R", "thumb", "AltRight MetaRight");
export const typingFinger = (code: string, thumb: "L" | "R" = "R") => code === "Space" ? [thumb, "thumb"] as const : assignments[code];

// CCD rotates the existing rig; no replacement hands, meshes or render loop.
function reach(tip: THREE.Object3D, links: THREE.Object3D[], target: THREE.Vector3, iterations: number, step: number) {
  const origin = new THREE.Vector3(), from = new THREE.Vector3(), to = new THREE.Vector3(), axis = new THREE.Vector3();
  const inverse = new THREE.Quaternion(), rotation = new THREE.Quaternion();
  for (let i = 0; i < iterations; i++) {
    for (const link of links) {
      link.getWorldPosition(origin); link.getWorldQuaternion(inverse).invert();
      tip.getWorldPosition(from).sub(origin).applyQuaternion(inverse).normalize();
      to.copy(target).sub(origin).applyQuaternion(inverse).normalize();
      const angle = Math.min(step, Math.acos(THREE.MathUtils.clamp(from.dot(to), -1, 1)));
      axis.crossVectors(from, to);
      if (angle < .00001 || axis.lengthSq() < .00000001) continue;
      rotation.setFromAxisAngle(axis.normalize(), angle);
      link.quaternion.multiply(rotation); link.updateMatrixWorld(true);
    }
    if (tip.getWorldPosition(from).distanceToSquared(target) < .000001) break;
  }
}

export default function typingHands(character: THREE.Object3D) {
  const mesh = character.getObjectByName("Hand") as THREE.SkinnedMesh;
  const fingers = ["index", "middle", "ring", "pinky", "thumb"] as const;
  const hands = (["L", "R"] as const).map(side => {
    const wrist = character.getObjectByName(`hand${side}`)!;
    const forearm = character.getObjectByName(`forearm${side}`)!;
    const upper = character.getObjectByName(`upper_arm${side}`)!;
    const bones: THREE.Object3D[] = [];
    upper.traverse(bone => { if ((bone as THREE.Bone).isBone) bones.push(bone); });
    const tips = Object.fromEntries(fingers.map(finger => {
      const bone = character.getObjectByName(finger === "thumb" ? `thumb03${side}` : `f_${finger}03${side}`)!;
      const marker = new THREE.Object3D(); marker.name = `TypingTip${side}${finger}`; bone.add(marker);
      // Keep the actual distal skin vertices, then choose the underside pad in the seated pose.
      const index = mesh.skeleton.bones.indexOf(bone as THREE.Bone);
      const positions = mesh.geometry.attributes.position, indices = mesh.geometry.attributes.skinIndex, weights = mesh.geometry.attributes.skinWeight;
      const vertices: { index: number; local: THREE.Vector3 }[] = [];
      for (let i = 0; i < positions.count; i++) {
        if (![0, 1, 2, 3].some(j => indices.getComponent(i, j) === index && weights.getComponent(i, j) > .55)) continue;
        const local = new THREE.Vector3().fromBufferAttribute(positions, i).applyMatrix4(mesh.bindMatrix).applyMatrix4(mesh.skeleton.boneInverses[index]);
        vertices.push({ index: i, local });
      }
      const maxY = Math.max(...vertices.map(v => v.local.y));
      const candidates = vertices.filter(v => v.local.y > maxY * .7);
      return [finger, { marker, candidates }];
    })) as Record<Finger, { marker: THREE.Object3D; candidates: { index: number; local: THREE.Vector3 }[] }>;
    return { side, wrist, forearm, upper, bones, tips, rest: [] as THREE.Quaternion[], wristPosition: new THREE.Vector3(), wristRotation: new THREE.Quaternion(), tipPositions: {} as Record<Finger, THREE.Vector3>, target: new THREE.Vector3(), current: new THREE.Vector3(), finger: "index" as Finger, amount: 0, until: 0, held: new Set<string>() };
  });
  let active = false, nextThumb: "L" | "R" = "L";
  const setActive = (value: boolean) => {
    if (value === active) return;
    active = value;
    if (!active) { hands.forEach(h => { h.held.clear(); h.amount = 0; }); return; }
    character.updateMatrixWorld(true);
    for (const hand of hands) {
      hand.rest = hand.bones.map(bone => bone.quaternion.clone());
      character.worldToLocal(hand.wrist.getWorldPosition(hand.wristPosition));
      hand.wrist.getWorldQuaternion(hand.wristRotation);
      for (const finger of fingers) {
        const { marker, candidates } = hand.tips[finger];
        let lowest = Infinity;
        for (const candidate of candidates) {
          const vertex = new THREE.Vector3().fromBufferAttribute(mesh.geometry.attributes.position, candidate.index);
          mesh.applyBoneTransform(candidate.index, vertex); mesh.localToWorld(vertex);
          const height = character.worldToLocal(vertex.clone()).y;
          if (height < lowest) { lowest = height; marker.position.copy(marker.parent!.worldToLocal(vertex)); }
        }
        hand.tipPositions[finger] = character.worldToLocal(marker.getWorldPosition(new THREE.Vector3()));
      }
    }
  };
  const press = (event: KeyMotion) => {
    if (!active) return;
    if (!event.down) { hands.forEach(h => h.held.delete(event.code)); return; }
    if (hands.some(h => h.held.has(event.code))) return;
    const assignment = typingFinger(event.code, event.thumb || nextThumb);
    if (!assignment || event.x === undefined || event.y === undefined) return;
    const [side, finger] = assignment, hand = hands.find(h => h.side === side)!;
    if (event.code === "Space") nextThumb = side === "L" ? "R" : "L";
    hand.finger = finger;
    // Space is deliberately contacted on each thumb's own half.
    const x = event.code === "Space" ? event.x + (side === "L" ? -85 : 85) : event.x;
    hand.target.set(2.58 - 5.16 * x / 1120, KEYBOARD_HEIGHT, 4.75 - 2.4 * event.y / 420);
    hand.current.copy(character.worldToLocal(hand.tips[finger].marker.getWorldPosition(new THREE.Vector3())));
    hand.held.add(event.code); hand.until = performance.now() + 180;
  };
  const update = (delta: number) => {
    if (!active) return;
    for (const hand of hands) {
      hand.bones.forEach((bone, i) => bone.quaternion.copy(hand.rest[i]));
      const pressing = hand.held.size > 0 || performance.now() < hand.until;
      hand.amount = THREE.MathUtils.damp(hand.amount, pressing ? 1 : 0, pressing ? 35 : 14, delta);
      if (hand.amount < .001) continue;
      character.updateMatrixWorld(true);
      const start = hand.tipPositions[hand.finger];
      hand.current.lerp(pressing ? hand.target : start, 1 - Math.exp(-(pressing ? 35 : 14) * delta));
      const wristTarget = hand.wristPosition.clone().add(hand.current.clone().sub(start));
      // Lift the wrist a little: the selected finger presses down while its neighbours hover.
      wristTarget.y += .13 * hand.amount;
      reach(hand.wrist, [hand.forearm, hand.upper], character.localToWorld(wristTarget), 16, .18);
      hand.wrist.quaternion.copy(hand.wrist.parent!.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(hand.wristRotation));
      hand.wrist.updateMatrixWorld(true);
      const tip = hand.tips[hand.finger].marker;
      const links: THREE.Object3D[] = [];
      for (let bone = tip.parent; bone && bone !== hand.wrist; bone = bone.parent) links.push(bone);
      reach(tip, links, character.localToWorld(hand.current.clone()), 12, .12);
    }
  };
  return { setActive, press, update, dispose: () => hands.forEach(h => fingers.forEach(f => h.tips[f].marker.removeFromParent())) };
}


