import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap-trial/ScrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
export let smoother: ScrollSmoother;

const Navbar = () => {
  useEffect(() => {
    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll<HTMLAnchorElement>(".header ul a");
    let navigationCorrection: gsap.core.Tween | undefined;
    const handleNavigation = (event: Event) => {
      const pointer = event as MouseEvent;
      if (pointer.metaKey || pointer.ctrlKey || pointer.shiftKey || pointer.altKey) return;
      if (smoother) {
        event.preventDefault();
        const link = event.currentTarget as HTMLAnchorElement;
        const section = link.getAttribute("data-href");
        if (section) {
          navigationCorrection?.kill();
          smoother.scrollTo(section, true, "top top");
          // Earlier sections can reveal content while this scroll crosses them.
          // Retarget only if their layout changed the destination; keep one scroll owner.
          navigationCorrection = gsap.delayedCall(smoother.smooth() + .1, () => {
            const destination = document.querySelector<HTMLElement>(section);
            if (!destination) return;
            const remaining = destination.getBoundingClientRect().top;
            if (Math.abs(remaining) > 3) {
              smoother.scrollTo(destination, true, "top top");
            }
          });
        }
      }
    };
    const handleResize = () => ScrollSmoother.refresh(true);
    links.forEach((link) => link.addEventListener("click", handleNavigation));
    window.addEventListener("resize", handleResize);

    return () => {
      links.forEach((link) => link.removeEventListener("click", handleNavigation));
      window.removeEventListener("resize", handleResize);
      navigationCorrection?.kill();
      smoother.kill();
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          Mine
        </a>
        <a
          href="mailto:Sapramine@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          Sapramine@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#research" href="#research">
              <HoverLinks text="RESEARCH" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
