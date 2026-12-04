import { PropsWithChildren, useEffect, useState } from "react";
import { useBoot } from "../context/BootProvider";
import "./styles/Landing.css";

import HeroGreeting, { heroGreetings } from "./HeroGreeting";

const Landing = ({ children }: PropsWithChildren) => {
  const { isBooting } = useBoot();
  const [greetingIndex, setGreetingIndex] = useState(0);
  useEffect(() => {
    if (isBooting) return;
    const timer = setInterval(() => {
      if (!document.hidden && window.scrollY < window.innerHeight * 0.6) {
        setGreetingIndex(index => (index + 1) % heroGreetings.length);
      }
    }, 4400);
    return () => clearInterval(timer);
  }, [isBooting]);

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2 className="hero-greeting" aria-label={heroGreetings[greetingIndex].label}>
              <HeroGreeting index={greetingIndex} playing={!isBooting}/>
            </h2>
            <h1>I'm Mine</h1>
          </div>
          <div className="landing-info">
            <h3>A Software</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Engineer</div>
              <div className="landing-h2-2">Developer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Developer</div>
              <div className="landing-h2-info-1">Engineer</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;




