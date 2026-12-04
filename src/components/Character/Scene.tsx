import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { setCharTimeline, setAllTimeline } from "../utils/GsapScroll";
import setCharacter, { disposeModel } from "./utils/character";
import setLighting from "./utils/lighting";
import { useBoot } from "../../context/BootProvider";
import handleResize from "./utils/resizeUtils";
import {
  handleMouseMove,
  handleTouchEnd,
  handleHeadRotation,
  handleTouchMove,
} from "./utils/mouseUtils";
import setAnimations from "./utils/animationUtils";

import typingHands, { type KeyMotion } from "./utils/typingHands";
import ComputerWorkspace from "./ComputerWorkspace";
import computerInteraction from "./utils/computerInteraction";
const Scene = () => {
 const handsRef=useRef<ReturnType<typeof typingHands>>();
 const interactiveTyping=useRef<(active:boolean)=>void>(()=>{});
 const workspaceOpen=useRef(false);
 const keyMotion=(event:KeyMotion)=>handsRef.current?.press(event);
 const [workspaceHosts,setWorkspaceHosts]=useState<{screen:HTMLElement;keyboard:HTMLElement}|null>(null);
 const [workspaceTheme,setWorkspaceTheme]=useState<"dark"|"light">("dark");
 const themeRef=useRef(workspaceTheme);themeRef.current=workspaceTheme;
 const themeComputer=useRef<(theme:"dark"|"light")=>void>(()=>{});
 const changeTheme=(theme:"dark"|"light")=>{setWorkspaceTheme(theme);themeComputer.current(theme);};

 const computerButton=useRef<HTMLButtonElement>(null);
 const closeComputer=useRef<()=>void>(()=>{});
  const canvasDiv = useRef<HTMLDivElement | null>(null);
  const hoverDivRef = useRef<HTMLDivElement>(null);
  const { setAssetsReady, isBooting } = useBoot();
  const bootingRef = useRef(isBooting);
  bootingRef.current = isBooting;
  const startIntroRef = useRef<() => void>();
  useEffect(() => { if (!isBooting) startIntroRef.current?.(); }, [isBooting]);

  useEffect(() => {
    if (canvasDiv.current) {
      let disposed = false;
      let animationContext: gsap.Context | undefined;
      let frameId = 0;
      let rect = canvasDiv.current.getBoundingClientRect();
      let container = { width: rect.width, height: rect.height };
      const aspect = container.width / container.height;
      const scene = new THREE.Scene();
      let isVisible = true;
      let removeHover: (() => void) | undefined;
      let computer: ReturnType<typeof computerInteraction> | undefined;
      let disposeAnimations: (() => void) | undefined;

      const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setSize(container.width, container.height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      canvasDiv.current.appendChild(renderer.domElement);

      const camera = new THREE.PerspectiveCamera(14.5, aspect, 0.1, 1000);
      camera.position.z = 10;
      camera.position.set(0, 13.1, 24.7);
      camera.zoom = 1.1;
      camera.updateProjectionMatrix();

      let characterRoot: THREE.Object3D | undefined;
      let headBone: THREE.Object3D | null = null;
      let screenLight: any | null = null;
      let mixer: THREE.AnimationMixer;

      const clock = new THREE.Clock();

      const light = setLighting(scene);
      const { loadCharacter } = setCharacter(renderer, scene, camera);

      const onResize = () => handleResize(renderer, camera, canvasDiv);
      window.addEventListener("resize", onResize);

      // React StrictMode's discarded effect must not start another model load.
      const loadTimeout = setTimeout(() => loadCharacter(() => disposed).then((gltf) => {
        if (gltf && !disposed) {
          animationContext = gsap.context(() => {
            setCharTimeline(gltf.scene, camera);
            setAllTimeline();
          });
          const animations = setAnimations(gltf);
          if (hoverDivRef.current) removeHover = animations.hover(gltf, hoverDivRef.current);
          disposeAnimations = animations.dispose;
          mixer = animations.mixer;
          let character = gltf.scene;
          characterRoot = character;
          scene.add(character);
          handsRef.current=typingHands(character);
          interactiveTyping.current=animations.setInteractiveTyping;
          computer=computerInteraction(camera,character,canvasDiv.current!,computerButton.current!,(screen,keyboard)=>{setWorkspaceHosts({screen,keyboard});workspaceOpen.current=true;});
          closeComputer.current=()=>computer?.close();
          themeComputer.current=computer.setTheme;
          computer.setTheme(themeRef.current);
          headBone = character.getObjectByName("spine006") || null;
          screenLight = character.getObjectByName("screenlight") || null;
          startIntroRef.current = () => {
            light.turnOnLights();
            animations.startIntro();
          };
          setAssetsReady(true);
          if (!bootingRef.current) startIntroRef.current?.();
        }
      }).catch((error) => { if (!disposed) console.error("Character load failed", error); }), 0);

      const observer = new IntersectionObserver(([entry]) => { isVisible = entry.isIntersecting && entry.intersectionRatio > 0.01; }, { threshold: 0.01 });
      observer.observe(canvasDiv.current);

      let mouse = { x: 0, y: 0 },
        interpolation = { x: 0.1, y: 0.2 };

      const onMouseMove = (event: MouseEvent) => {
        handleMouseMove(event, (x, y) => (mouse = { x, y }));
      };
      const onTouchMove = (event: TouchEvent) => {
        handleTouchMove(event, (x, y) => (mouse = { x, y }));
      };
      const onTouchEnd = () => {
        handleTouchEnd((x, y, interpolationX, interpolationY) => {
          mouse = { x, y };
          interpolation = { x: interpolationX, y: interpolationY };
        });
      };

      document.addEventListener("mousemove", onMouseMove);
      const landingDiv = document.getElementById("landingDiv");
      if (landingDiv) {
        landingDiv.addEventListener("touchmove", onTouchMove, { passive: true });
        landingDiv.addEventListener("touchend", onTouchEnd);
      }
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const delta = Math.min(clock.getDelta(), 0.05);
        if (bootingRef.current) return;
        if ((!isVisible && !computer?.isActive()) || document.hidden) {
          if (computerButton.current) computerButton.current.style.display = "none";
          return;
        }
        if (headBone && !computer?.isActive()) {
          handleHeadRotation(
            headBone,
            mouse.x,
            mouse.y,
            interpolation.x,
            interpolation.y,
            THREE.MathUtils.lerp
          );

        }
        if (screenLight) light.setPointLight(screenLight, characterRoot);
        interactiveTyping.current(workspaceOpen.current);
        handsRef.current?.setActive(workspaceOpen.current);
        if (mixer) {
          mixer.update(delta);
        }
        handsRef.current?.update(delta);
        computer?.update();
        renderer.render(scene, camera);
      };
      animate();
      return () => {
        disposed = true;
        cancelAnimationFrame(frameId);
        startIntroRef.current = undefined;
        clearTimeout(loadTimeout);
        observer.disconnect();
        computer?.dispose();
        handsRef.current?.dispose();handsRef.current=undefined;
        removeHover?.();
        disposeAnimations?.();
        mixer?.stopAllAction();
        mixer?.uncacheRoot(scene);
        light.dispose();
        animationContext?.revert();
        window.removeEventListener("resize", onResize);
        document.removeEventListener("mousemove", onMouseMove);
        disposeModel(scene);
        scene.clear();
        renderer.dispose();
        if (canvasDiv.current?.contains(renderer.domElement)) {
          canvasDiv.current.removeChild(renderer.domElement);
        }
        if (landingDiv) {
          document.removeEventListener("mousemove", onMouseMove);
          landingDiv.removeEventListener("touchmove", onTouchMove);
          landingDiv.removeEventListener("touchend", onTouchEnd);
        }
      };
    }
  }, []);

  return (
    <>
      <button ref={computerButton} className="computer-cue" data-cursor="disable" aria-label="Open computer workspace">☞ Explore my computer</button>
      {workspaceHosts && <ComputerWorkspace onKeyMotion={keyMotion} screenHost={workspaceHosts.screen} keyboardHost={workspaceHosts.keyboard} theme={workspaceTheme} onThemeChange={changeTheme} onClose={()=>{workspaceOpen.current=false;setWorkspaceHosts(null);closeComputer.current();}}/>}
      {workspaceHosts && <><button className="workspace-theme-toggle" onClick={()=>changeTheme(workspaceTheme==="dark"?"light":"dark")}>{workspaceTheme==="dark"?"☀ Light mode":"☾ Dark mode"}</button><button className="exit-computer" onClick={()=>{workspaceOpen.current=false;setWorkspaceHosts(null);closeComputer.current();}}>← Back to portfolio · Esc</button></>}

      <div className="character-container">
        <div className="character-model" ref={canvasDiv}>
          <div className="character-rim"></div>
          <div className="character-hover" ref={hoverDivRef}></div>
        </div>
      </div>
    </>
  );
};

export default Scene;


