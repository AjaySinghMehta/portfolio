import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import {
  BallCollider,
  Physics,
  RigidBody,
  RapierRigidBody,
} from "@react-three/rapier";

const textureLoader = new THREE.TextureLoader();
const technologies = [
  {
    "id": "python",
    "name": "Python",
    "color": "#3776AB"
  },
  {
    "id": "kotlin",
    "name": "Kotlin",
    "color": "#7F52FF"
  },
  {
    "id": "swift",
    "name": "Swift",
    "color": "#F05138"
  },
  {
    "id": "react",
    "name": "React",
    "color": "#087EA4"
  },
  {
    "id": "nextjs",
    "name": "Next.js",
    "color": "#111111"
  },
  {
    "id": "typescript",
    "name": "TypeScript",
    "color": "#3178C6"
  },
  {
    "id": "fastapi",
    "name": "FastAPI",
    "color": "#009688"
  },
  {
    "id": "mongodb",
    "name": "MongoDB",
    "color": "#168B45"
  },
  {
    "id": "docker",
    "name": "Docker",
    "color": "#2496ED"
  },
  {
    "id": "tensorflow",
    "name": "TensorFlow",
    "color": "#FF6F00"
  },
  {
    "id": "android",
    "name": "Android",
    "color": "#3DDC84"
  },
  {
    "id": "nodejs",
    "name": "Node.js",
    "color": "#339933"
  },
  {
    "id": "pytorch",
    "name": "PyTorch",
    "color": "#EE4C2C"
  },
  {
    "id": "huggingface",
    "name": "Hugging Face",
    "color": "#FFD21E"
  },
  {
    "id": "redis",
    "name": "Redis",
    "color": "#DC382D"
  },
  {
    "id": "go",
    "name": "Go",
    "color": "#00ADD8"
  },
  {
    "id": "postgresql",
    "name": "PostgreSQL",
    "color": "#4169E1"
  },
  {
    "id": "git",
    "name": "Git",
    "color": "#F05032"
  },
  {
    "id": "livekit",
    "name": "LiveKit",
    "color": "#5D3DF5"
  },
  {
    "id": "webrtc",
    "name": "WebRTC",
    "color": "#168A52"
  }
];
const textures = technologies.map(({ id }) => {
  const texture = textureLoader.load(`/images/tech/${id}.svg`);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
});

const skillGroups = [
  {
    "title": "AI & Machine Learning",
    "description": "Model hosting and training, prompt engineering, and multilingual conversational AI for IVR.",
    "skills": [
      "Model Training",
      "Self-hosted LLMs",
      "Prompt Engineering",
      "vLLM",
      "PyTorch",
      "Hugging Face Transformers",
      "Intent Routing",
      "Structured Extraction",
      "Call-quality Evaluation",
      "Azure Speech",
      "STT / TTS",
      "IndicTrans2",
      "TensorFlow Lite"
    ]
  },
  {
    "title": "Full-stack Development",
    "description": "Web applications, dashboards, APIs and real-time communication.",
    "skills": [
      "Python",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Express",
      "FastAPI",
      "Tailwind CSS",
      "MongoDB",
      "MySQL",
      "REST APIs"
    ]
  },
  {
    "title": "Mobile Development",
    "description": "Native keyboards, multilingual input and on-device intelligence.",
    "skills": [
      "Kotlin",
      "Java",
      "Android SDK",
      "Jetpack Compose",
      "Swift",
      "SwiftUI",
      "UIKit",
      "C++ / JNI",
      "Coroutines",
      "Google ML Kit",
      "Flutter",
      "Firebase"
    ]
  },
  {
    "title": "Infrastructure & Real-time Systems",
    "description": "LiveKit and WebRTC calling, model serving, service orchestration and streaming audio pipelines.",
    "skills": [
      "Go",
      "Docker",
      "Linux",
      "Redis",
      "PostgreSQL",
      "gRPC",
      "Protocol Buffers",
      "WebSockets",
      "WebRTC",
      "LiveKit",
      "Prometheus",
      "Grafana",
      "Git"
    ]
  },
  {
    "title": "Testing & Data",
    "description": "Software quality, API validation, analysis and reporting.",
    "skills": [
      "Selenium",
      "Appium",
      "API Testing",
      "Functional Testing",
      "Regression Testing",
      "pytest",
      "Playwright",
      "Jira",
      "SQL",
      "Power BI"
    ]
  }
];

const sphereGeometry = new THREE.SphereGeometry(1, 20, 16);

const spheres = [...Array(30)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  material: THREE.MeshStandardMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const cameraRotation = useMemo(() => new THREE.Quaternion(), []);

  useFrame(({ camera }, delta) => {
    if (!isActive) return;
    delta = Math.min(0.1, delta);
    // Counter the physics rotation so the printed logo and name stay upright and face the viewer.
    const rotation = api.current!.rotation();
    camera.getWorldQuaternion(cameraRotation);
    mesh.current?.quaternion.set(rotation.x, rotation.y, rotation.z, rotation.w).invert().multiply(cameraRotation);
    const impulse = vec
      .copy(api.current!.translation())
      .normalize()
      .multiplyScalar(-28 * delta * scale);
    impulse.y *= 2;

    api.current?.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={1.2}
      angularDamping={3}
      friction={0.2}
      position={[r(20), r(20) - 25, r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <mesh
        ref={mesh}
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}

      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);
  const target = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      target.set(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = ({ showAnimation = true }: { showAnimation?: boolean }) => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const scene = document.querySelector(".techstack-scene");
    if (!showAnimation || !scene) { setIsActive(false); return; }
    let intersects = false;
    const sync = () => setIsActive(intersects && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      sync();
    }, { rootMargin: "100px 0px" });
    observer.observe(scene);
    document.addEventListener("visibilitychange", sync);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", sync); };
  }, [showAnimation]);
  const materials = useMemo(() => {
    return textures.map(
      (texture) =>
        new THREE.MeshStandardMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.08,
          metalness: 0.1,
          roughness: 0.5,
          envMapIntensity: 0.35,
        })
    );
  }, []);

  return (
    <section className="techstack" aria-labelledby="techstack-heading">
      <header className="techstack-header section-container">
        <h2 id="techstack-heading">My Techstack</h2>
        <p>AI engineering, full-stack platforms and native mobile experiences.</p>
      </header>
      {showAnimation && <>
      <div className="techstack-scene">
      <Canvas
        shadows
        dpr={1}
        frameloop={isActive ? "always" : "never"}
        gl={{ alpha: true, stencil: false, depth: true, antialias: true }}
        camera={{ position: [0, 0, 20], fov: 28, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1)}
        className="tech-canvas"
      >
        <ambientLight intensity={1} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          castShadow
          shadow-mapSize={[256, 256]}
        />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Physics gravity={[0, 0, 0]} paused={!isActive}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              {...props}
              material={materials[i % materials.length]}
              isActive={isActive}
            />
          ))}
        </Physics>
        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.5}
          environmentRotation={[0, 4, 2]}
        />
      </Canvas>
      </div>
      <ul className="techstack-labels" aria-label="Technology stack">
        {technologies.map((tech) => (
          <li key={tech.id}><span style={{ backgroundColor: tech.color }} />{tech.name}</li>
        ))}
      </ul>
      </>}
      <div className="skill-groups section-container">
        {skillGroups.map((group) => (
          <section className="skill-group" key={group.title} aria-label={group.title}>
            <h3>{group.title}</h3>
            <p>{group.description}</p>
            <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          </section>
        ))}
      </div>
    </section>
  );
};

export default TechStack;

