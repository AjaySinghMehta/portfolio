import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(pointer: coarse)").matches) return;
    const cursor = cursorRef.current!;
    let hover = false;
    const x = gsap.quickTo(cursor, "x", { duration: 0.25, ease: "power3.out" });
    const y = gsap.quickTo(cursor, "y", { duration: 0.25, ease: "power3.out" });
    const move = (event: MouseEvent) => {
      if (!hover) { x(event.clientX); y(event.clientY); }
    };
    const over = (event: MouseEvent) => {
      const element = (event.target as Element).closest<HTMLElement>("[data-cursor]");
      if (!element) return;
      if (element.dataset.cursor === "icons") {
        const rect = element.getBoundingClientRect();
        hover = true;
        cursor.classList.add("cursor-icons");
        cursor.style.setProperty("--cursorH", `${rect.height}px`);
        x(rect.left); y(rect.top);
      }
      if (element.dataset.cursor === "disable") cursor.classList.add("cursor-disable");
    };
    const out = (event: MouseEvent) => {
      const element = (event.target as Element).closest("[data-cursor]");
      if (!element || (event.relatedTarget instanceof Node && element.contains(event.relatedTarget))) return;
      hover = false;
      cursor.classList.remove("cursor-disable", "cursor-icons");
    };
    document.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    return () => {
      document.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      x.tween.kill(); y.tween.kill();
    };
  }, []);
  return <div className="cursor-main" ref={cursorRef} />;
};
export default Cursor;
