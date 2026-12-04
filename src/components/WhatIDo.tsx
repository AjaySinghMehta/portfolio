import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    const updateHeights = () => {
      containerRef.current.forEach((card) => {
        const inner = card?.querySelector<HTMLElement>(".what-content-in");
        const skills = card?.querySelector<HTMLElement>(".what-content-flex");
        if (!card || !inner || !skills) return;
        const contentHeight = skills.getBoundingClientRect().bottom - inner.getBoundingClientRect().top;
        card.style.setProperty("--expanded-height", `${Math.ceil(contentHeight + 155)}px`);
      });
    };
    const observer = new ResizeObserver(updateHeights);
    containerRef.current.forEach(card => {
      const skills = card?.querySelector(".what-content-flex");
      if (skills) observer.observe(skills);
    });
    updateHeights();
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (ScrollTrigger.isTouch) {
      containerRef.current.forEach((container) => {
        if (container) {
          container.classList.remove("what-noTouch");
          container.addEventListener("click", () => handleClick(container));
        }
      });
    }
    return () => {
      containerRef.current.forEach((container) => {
        if (container) {
          container.removeEventListener("click", () => handleClick(container));
        }
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>SOFTWARE</h3>
              <h4>Full-stack platforms</h4>
              <p>
                Web platforms, real-time communication and backend services,
                from API integration to dashboards and data workflows.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Python</div>
                <div className="what-tags">TypeScript</div>
                <div className="what-tags">FastAPI</div>
                <div className="what-tags">React</div>
                <div className="what-tags">Tailwind CSS</div>
                <div className="what-tags">Node.js</div>
                <div className="what-tags">Next.js</div>
                <div className="what-tags">Express</div>
                <div className="what-tags">WebSockets</div>
                <div className="what-tags">MongoDB</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>MOBILE &amp; AI</h3>
              <h4>Models, voice agents &amp; native apps</h4>
              <p>
                Self-hosted AI, model training and prompt engineering for IVR,
                alongside native keyboards, translation and speech pipelines.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Kotlin</div>
                <div className="what-tags">Swift</div>
                <div className="what-tags">Jetpack Compose</div>
                <div className="what-tags">SwiftUI</div>
                <div className="what-tags">Azure Speech</div>
                <div className="what-tags">ML Kit</div>
                <div className="what-tags">TensorFlow Lite</div>
                <div className="what-tags">Prompt Engineering</div>
                <div className="what-tags">Model Training</div>
                <div className="what-tags">vLLM</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
