import { createContext, PropsWithChildren, useContext, useState } from "react";
import BootScreen from "../components/BootScreen";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { smoother } from "../components/Navbar";

interface BootState {
  isBooting: boolean;
  setIsBooting: (value: boolean) => void;
  assetsReady: boolean;
  setAssetsReady: (value: boolean) => void;
}
const BootContext = createContext<BootState | null>(null);
export const BootProvider = ({ children }: PropsWithChildren) => {
  const [isBooting, setIsBooting] = useState(true);
  const [assetsReady, setAssetsReady] = useState(false);
  const [visible,setVisible]=useState(true),[revealing,setRevealing]=useState(false);
  return <BootContext.Provider value={{ isBooting, setIsBooting, assetsReady, setAssetsReady }}>
    {visible && <BootScreen ready={assetsReady} onReveal={()=>{setIsBooting(false);setRevealing(true);}} onEnter={()=>{setVisible(false);setRevealing(false);requestAnimationFrame(()=>{ScrollTrigger.refresh();smoother?.scrollTop(0);});}} />}
    <main className={`main-body${revealing?" entry-landing-opening":""}`}>{children}</main>
  </BootContext.Provider>;
};
export const useBoot = () => {
  const context = useContext(BootContext);
  if (!context) throw new Error("useBoot must be used within BootProvider");
  return context;
};


