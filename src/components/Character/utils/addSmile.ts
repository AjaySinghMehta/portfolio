import * as THREE from "three";

type Vertex = Record<string, number[]>;

// Cut the skin itself, then place the teeth behind its edge in the head's rest pose.
export default function addSmile(character: THREE.Object3D) {
  const face = character.getObjectByName("Plane007") as THREE.SkinnedMesh;
  const bone = character.getObjectByName("spine006");
  if (!face?.isSkinnedMesh || !bone || Array.isArray(face.material)) return;
  const centerY = 12.58;
  const opening = new THREE.Shape();
  opening.moveTo(-.47, .09);
  opening.bezierCurveTo(-.20, .12, .20, .12, .47, .09);
  opening.bezierCurveTo(.51, .085, .50, .03, .465, -.035);
  opening.lineTo(.39, -.15);
  opening.bezierCurveTo(.32, -.225, -.32, -.225, -.39, -.15);
  opening.lineTo(-.465, -.035);
  opening.bezierCurveTo(-.50, .03, -.51, .085, -.47, .09);
  const contour = opening.getPoints(10);
  contour.pop();
  if (THREE.ShapeUtils.isClockWise(contour)) contour.reverse();

  const source = face.geometry;
  // Carry morph targets through the same clipping/interpolation as the skin.
  // The eyelids are part of this face mesh, so dropping these disables blinking.
  const attributes = [
    ...Object.entries(source.attributes),
    ...Object.entries(source.morphAttributes).flatMap(([key, targets]) =>
      targets.map((attr, index) => [`morph:${key}:${index}`, attr] as const))
  ];
  const output: Record<string, number[]> = Object.fromEntries(attributes.map(([key]) => [key, []]));
  const read = (index: number): Vertex => Object.fromEntries(attributes.map(([key, attr]) => [key,
    Array.from({ length: attr.itemSize }, (_, c) => [attr.getX, attr.getY, attr.getZ, attr.getW][c].call(attr, index))
  ]));
  const mix = (a: Vertex, b: Vertex, t: number): Vertex => Object.fromEntries(attributes.map(([key]) => [key,
    key === "skinIndex" ? a[key] : a[key].map((value, i) => THREE.MathUtils.lerp(value, b[key][i], t))
  ]));
  const emit = (polygon: Vertex[]) => {
    for (let i = 1; i < polygon.length - 1; i++) {
      for (const v of [polygon[0], polygon[i], polygon[i + 1]]) {
        for (const [key] of attributes) output[key].push(...v[key]);
      }
    }
  };
  const half = (polygon: Vertex[], a: THREE.Vector2, b: THREE.Vector2, inside: boolean) => {
    const result: Vertex[] = [];
    const distance = (v: Vertex) => (b.x - a.x) * (v.position[1] - centerY - a.y) - (b.y - a.y) * (v.position[0] - a.x);
    for (let i = 0; i < polygon.length; i++) {
      const p = polygon[i], q = polygon[(i + 1) % polygon.length];
      const dp = distance(p), dq = distance(q);
      const pIn = inside ? dp >= 0 : dp <= 0, qIn = inside ? dq >= 0 : dq <= 0;
      if (pIn) result.push(p);
      if (pIn !== qIn) result.push(mix(p, q, dp / (dp - dq)));
    }
    return result;
  };
  const indices = source.index;
  const count = indices?.count ?? source.attributes.position.count;
  for (let i = 0; i < count; i += 3) {
    let polygon = [0, 1, 2].map(j => read(indices ? indices.getX(i + j) : i + j));
    const positions = polygon.map(v => v.position);
    if (positions.some(p => p[2] < .5) || positions.every(p => p[0] < -.52) || positions.every(p => p[0] > .52)
      || positions.every(p => p[1] < centerY - .23) || positions.every(p => p[1] > centerY + .13)) {
      emit(polygon); continue;
    }
    // Subtract the convex opening, preserving the original skin attributes.
    for (let edge = 0; edge < contour.length && polygon.length; edge++) {
      const a = contour[edge], b = contour[(edge + 1) % contour.length];
      emit(half(polygon, a, b, false));
      polygon = half(polygon, a, b, true);
    }
  }
  const carved = new THREE.BufferGeometry();
  carved.morphTargetsRelative = source.morphTargetsRelative;
  for (const [key, attr] of attributes) {
    const copied = key === "skinIndex" ? new THREE.Uint16BufferAttribute(output[key], attr.itemSize)
      : new THREE.Float32BufferAttribute(output[key], attr.itemSize);
    copied.name = attr.name;
    if (key.startsWith("morph:")) {
      const [, channel, index] = key.split(":");
      (carved.morphAttributes[channel] ??= [])[Number(index)] = copied;
    } else {
      carved.setAttribute(key, copied);
    }
  }
  face.geometry = carved;

  // Match the skin exactly at the cut edge; the inner rim recedes into the head.
  const sampleFace = new THREE.Mesh(source, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
  sampleFace.updateMatrixWorld(true);
  const ray = new THREE.Raycaster();
  const sampleSkin = (x: number, y: number) => {
    ray.set(new THREE.Vector3(x, y + centerY, 3), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObject(sampleFace, false)[0];
    const normal = new THREE.Vector3(x * 1.1, -.4, 1).normalize();
    const color = new THREE.Vector3(1, 1, 1);
    if (hit?.face) {
      const ids = [hit.face.a, hit.face.b, hit.face.c];
      const vertices = ids.map(id => new THREE.Vector3().fromBufferAttribute(source.attributes.position, id));
      const weights = THREE.Triangle.getBarycoord(hit.point, vertices[0], vertices[1], vertices[2], new THREE.Vector3());
      if (weights) {
        normal.set(0, 0, 0); color.set(0, 0, 0);
        ids.forEach((id, i) => {
          const weight = weights.getComponent(i);
          normal.addScaledVector(new THREE.Vector3().fromBufferAttribute(source.attributes.normal, id), weight);
          color.addScaledVector(source.attributes.color ? new THREE.Vector3().fromBufferAttribute(source.attributes.color, id) : new THREE.Vector3(1, 1, 1), weight);
        });
        normal.normalize();
      }
    }
    return { z: hit?.point.z ?? (.94 + .4 * y - .55 * x * x), normal, color };
  };
  const grin = new THREE.Group();
  grin.name = "CharacterSmile";
  const rimPositions: number[] = [];
  const rimNormals: number[] = [], rimColors: number[] = [];
  const rim = contour.map(p => {
    const skin = sampleSkin(p.x, p.y);
    return {
      outer: { p: [p.x, p.y + centerY, skin.z], normal: skin.normal, color: skin.color },
      inner: { p: [p.x * .94, (p.y + .05) * .90 - .05 + centerY, skin.z - .13], normal: skin.normal, color: skin.color.clone().multiplyScalar(.72) }
    };
  });
  for (let i = 0; i < contour.length; i++) {
    const a = rim[i], b = rim[(i + 1) % rim.length];
    for (const v of [a.outer, b.outer, a.inner, b.outer, b.inner, a.inner]) {
      rimPositions.push(...v.p); rimNormals.push(...v.normal.toArray()); rimColors.push(...v.color.toArray());
    }
  }
  const rimGeometry = new THREE.BufferGeometry();
  rimGeometry.setAttribute("position", new THREE.Float32BufferAttribute(rimPositions, 3));
  rimGeometry.setAttribute("normal", new THREE.Float32BufferAttribute(rimNormals, 3));
  rimGeometry.setAttribute("color", new THREE.Float32BufferAttribute(rimColors, 3));
  const rimMaterial = (face.material as THREE.MeshStandardMaterial).clone();
  rimMaterial.vertexColors = (face.material as THREE.MeshStandardMaterial).vertexColors;
  rimMaterial.side = THREE.DoubleSide;
  rimMaterial.roughness = 1;
  grin.add(new THREE.Mesh(rimGeometry, rimMaterial));
  sampleFace.material.dispose();
  source.dispose();

  const enamel = new THREE.MeshStandardMaterial({ color: "#fff2df", emissive: "#fff2df", emissiveIntensity: .1, roughness: .4, side: THREE.DoubleSide });
  const cavity = new THREE.MeshStandardMaterial({ color: "#3a1e1b", roughness: 1, side: THREE.DoubleSide });
  const surface = (shape: THREE.Shape, material: THREE.Material, inset: number) => {
    const flat = new THREE.ShapeGeometry(shape, 18).toNonIndexed();
    const points: number[] = [];
    const split = (a: THREE.Vector2, b: THREE.Vector2, c: THREE.Vector2, level: number) => {
      if (!level) { for (const p of [a, b, c]) points.push(p.x, p.y, 0); return; }
      const ab = a.clone().add(b).multiplyScalar(.5), bc = b.clone().add(c).multiplyScalar(.5), ca = c.clone().add(a).multiplyScalar(.5);
      split(a, ab, ca, level - 1); split(ab, b, bc, level - 1);
      split(ca, bc, c, level - 1); split(ab, bc, ca, level - 1);
    };
    const pos = flat.attributes.position;
    for (let i = 0; i < pos.count; i += 3) split(
      new THREE.Vector2(pos.getX(i), pos.getY(i)), new THREE.Vector2(pos.getX(i + 1), pos.getY(i + 1)),
      new THREE.Vector2(pos.getX(i + 2), pos.getY(i + 2)), 3);
    flat.dispose();
    const geometry = new THREE.BufferGeometry();
    const normals: number[] = [];
    for (let i = 0; i < points.length; i += 3) {
      const x = points[i], y = points[i + 1];
      points[i + 1] += centerY;
      points[i + 2] = .94 + .4 * y - .55 * x * x - inset;
      normals.push(...new THREE.Vector3(1.1 * x, -.4, 1).normalize().toArray());
    }
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
    geometry.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
    grin.add(new THREE.Mesh(geometry, material));
  };
  surface(opening, cavity, .20);
  const upper = new THREE.Shape();
  upper.moveTo(-.45, .075);
  upper.bezierCurveTo(-.2, .10, .2, .10, .45, .075);
  upper.quadraticCurveTo(.45, -.01, .405, -.055);
  upper.quadraticCurveTo(0, -.105, -.405, -.055);
  upper.closePath();
  surface(upper, enamel, .10);
  const lower = new THREE.Shape();
  lower.moveTo(-.39, -.08);
  lower.quadraticCurveTo(0, -.13, .39, -.08);
  lower.lineTo(.35, -.145);
  lower.bezierCurveTo(.28, -.195, -.28, -.195, -.35, -.145);
  lower.closePath();
  surface(lower, enamel, .11);

  character.add(grin);
  character.updateMatrixWorld(true);
  bone.attach(grin);
}
