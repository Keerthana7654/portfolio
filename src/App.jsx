import { useEffect } from "react";
import { startMotion, scrollToEl } from "./motion.js";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Work from "./components/Work.jsx";
import CoreProjects from "./components/CoreProjects.jsx";
import Skills from "./components/Skills.jsx";
import Journey from "./components/Journey.jsx";
import Contact from "./components/Contact.jsx";

export default function App() {
  useEffect(() => {
    startMotion();
    // Smooth-scroll every in-page link (#about, #work, ...).
    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      scrollToEl(target);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <CoreProjects />
        <Skills />
        <Journey />
        <Contact />
      </main>
      <footer>
        <span>© 2026 Keerthana R.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
