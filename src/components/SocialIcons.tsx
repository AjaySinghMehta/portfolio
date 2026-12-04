import {
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const cleanups = [...document.querySelectorAll<HTMLElement>("#social > span")].map((element) => {
      const link = element.querySelector("a")!;
      const reset = () => {
        link.style.setProperty("--siLeft", "50%");
        link.style.setProperty("--siTop", "50%");
      };
      const move = (event: MouseEvent) => {
        const rect = element.getBoundingClientRect();
        link.style.setProperty("--siLeft", `${Math.max(10, Math.min(40, event.clientX - rect.left))}px`);
        link.style.setProperty("--siTop", `${Math.max(5, Math.min(40, event.clientY - rect.top))}px`);
      };
      element.addEventListener("mousemove", move);
      element.addEventListener("mouseleave", reset);
      return () => { element.removeEventListener("mousemove", move); element.removeEventListener("mouseleave", reset); };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href="https://www.linkedin.com" target="_blank">
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a href="https://x.com" target="_blank">
            <FaXTwitter />
          </a>
        </span>
        <span>
          <a href="https://www.instagram.com" target="_blank">
            <FaInstagram />
          </a>
        </span>
      </div>
      <a className="resume-button" href="#">
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
