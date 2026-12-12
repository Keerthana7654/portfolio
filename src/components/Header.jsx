import { useEffect, useRef } from "react";
import { onFrame } from "../motion.js";
import { profile } from "../data.js";

const links = ["About", "Work", "Projects", "Skills", "Journey", "Contact"];

export default function Header() {
  const ref = useRef(null);
  useEffect(() =>
    onFrame(() => {
      const hdr = ref.current;
      if (!hdr) return;
      // Switch to dark text over the light sections.
      const light = ["#about", "#skills"].some((s) => {
        const r = document.querySelector(s)?.getBoundingClientRect();
        return r && r.top < 60 && r.bottom > 60;
      });
      hdr.classList.toggle("light", light);
      hdr.classList.toggle("solid", window.scrollY > 40);
    }), []);

  return (
    <header id="hdr" ref={ref}>
      <a className="logo" href="#home">keerthana<i /></a>
      <nav aria-label="Main">
        {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`}>{l}</a>)}
      </nav>
      <a className="res" href={profile.resume} target="_blank" rel="noopener noreferrer">Resume ↗</a>
    </header>
  );
}
