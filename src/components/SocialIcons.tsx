import {
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { smoother } from "./Navbar";
import "./styles/Research.css";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  const [readingResume, setReadingResume] = useState(false);
  const resumeDialog = useRef<HTMLDialogElement>(null);
  const resumeUrl = "/resume/Mine_Sapra_Resume.pdf";
  useEffect(() => {
    if (!readingResume) return;
    const focused = document.activeElement as HTMLElement | null;
    const wasPaused = smoother?.paused();
    const dialog = resumeDialog.current;
    smoother?.paused(true);
    dialog?.showModal();
    return () => {
      dialog?.close();
      if (!wasPaused) smoother?.paused(false);
      focused?.focus({ preventScroll: true });
    };
  }, [readingResume]);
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
          <a href="https://www.linkedin.com/in/mine-sapra/" target="_blank" rel="noopener noreferrer" aria-label="Mine Sapra on LinkedIn">
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a href="https://x.com/minesapra" target="_blank" rel="noopener noreferrer" aria-label="Mine Sapra on X">
            <FaXTwitter />
          </a>
        </span>
        <span>
          <a href="https://www.instagram.com/whominesapra/" target="_blank" rel="noopener noreferrer" aria-label="Mine Sapra on Instagram">
            <FaInstagram />
          </a>
        </span>
      </div>
      <a className="resume-button" href={resumeUrl} aria-haspopup="dialog" data-cursor="disable" onClick={event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        setReadingResume(true);
      }}>
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes />
        </span>
      </a>
      {readingResume && createPortal(<dialog ref={resumeDialog} className="research-reader" aria-labelledby="resume-reader-title" onCancel={event => { event.preventDefault(); setReadingResume(false); }}>
        <header><div><small>RÉSUMÉ</small><h2 id="resume-reader-title">Mine Sapra — Software Engineer</h2></div><button type="button" aria-label="Close résumé" onClick={() => setReadingResume(false)}>×</button></header>
        <div className="research-reader-toolbar"><span>Read, search or zoom my résumé.</span><a href={resumeUrl} target="_blank" rel="noopener noreferrer">Open PDF in new tab ↗</a><a href={resumeUrl} download>Download PDF ↓</a></div>
        <iframe src={`${resumeUrl}#view=FitH`} title="Mine Sapra résumé" />
      </dialog>, document.body)}
    </div>
  );
};

export default SocialIcons;
