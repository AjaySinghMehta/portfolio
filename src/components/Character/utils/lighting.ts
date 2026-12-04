import * as THREE from "three";
import { RGBELoader } from "three-stdlib";
import { gsap } from "gsap";

const setLighting = (scene: THREE.Scene) => {
  const directionalLight = new THREE.DirectionalLight(0xc7a9ff, 0);
  directionalLight.intensity = 0;
  directionalLight.position.set(-0.47, -0.32, -1);
  directionalLight.castShadow = true;
  directionalLight.shadow.mapSize.width = 1024;
  directionalLight.shadow.mapSize.height = 1024;
  directionalLight.shadow.camera.near = 0.5;
  directionalLight.shadow.camera.far = 50;
  scene.add(directionalLight);

  const pointLight = new THREE.SpotLight(0xd8e6ff, 0, 10, 0.6, 0.95, 2);
  pointLight.position.set(3, 12, 4);
  pointLight.castShadow = false;
  scene.add(pointLight.target);
  const screenPosition = new THREE.Vector3(), facePosition = new THREE.Vector3();
  scene.add(pointLight);

  let disposed = false;
  let lightsOn = false;
  const environment = new RGBELoader()
    .setPath("/models/")
    .load("char_enviorment.hdr", function (texture) {
      if (disposed) { texture.dispose(); return; }
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
      scene.environmentIntensity = 0;
      scene.environmentRotation.set(5.76, 85.85, 1);
    });

  function setPointLight(screenLight: any, character?: THREE.Object3D) {
    const seated = screenLight.material.opacity > 0.9;
    if (character) {
      pointLight.position.copy(character.localToWorld(screenPosition.set(0,10.7,4.6)));
      pointLight.target.position.copy(character.localToWorld(facePosition.set(0,12.7,0)));
    }
    pointLight.intensity = THREE.MathUtils.lerp(pointLight.intensity, seated ? 65 : 0, 0.08);
    // The screen is an upward-facing light source, with no spill onto the legs.
    if (lightsOn) {
      scene.environmentIntensity = THREE.MathUtils.lerp(scene.environmentIntensity,seated ? 0.22 : 0.64,0.05);
      directionalLight.intensity = THREE.MathUtils.lerp(directionalLight.intensity,seated ? 0.35 : 1,0.05);
    }
  }
  const duration = 2;
  const ease = "power2.inOut";
  function turnOnLights() {
    lightsOn = true;
    gsap.to(scene, {
      environmentIntensity: 0.64,
      duration: duration,
      ease: ease,
    });
    gsap.to(directionalLight, {
      intensity: 1,
      duration: duration,
      ease: ease,
    });
    gsap.to(".character-rim", {
      y: "55%",
      opacity: 1,
      delay: 0.2,
      duration: 2,
    });
  }

  const dispose = () => {
    disposed = true;
    environment.dispose();
    gsap.killTweensOf(scene);
    gsap.killTweensOf(directionalLight);
    gsap.killTweensOf(".character-rim");
  };
  return { setPointLight, turnOnLights, dispose };
};

export default setLighting;
