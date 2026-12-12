import { useEffect, useRef } from "react";
import { onFrame, progress, clamp } from "../motion.js";
import { asset } from "../data.js";

const plain1 = "I'm Keerthana, a full-stack developer turning ideas into".split(" ");
const accent = "secure, tested".split(" ");
const plain2 = "products, from the database to the last pixel.".split(" ");

export default function About() {
  const sec = useRef(null), big = useRef(null), para = useRef(null), facts = useRef(null);

  useEffect(() => {
    const words = [...big.current.querySelectorAll(".w")];
    return onFrame(() => {
      const H = innerHeight;
      let q;
      if (innerWidth >= 900) {
        // Pinned: words light up as the section scrolls.
        const pr = progress(sec.current);
        q = clamp(pr / 0.62);
        para.current.classList.toggle("on", pr > 0.55);
        facts.current.classList.toggle("on", pr > 0.68);
      } else {
        const r = big.current.getBoundingClientRect();
        q = clamp((H * 0.85 - r.top) / (r.height + H * 0.3));
        para.current.classList.toggle("on", para.current.getBoundingClientRect().top < H * 0.9);
        facts.current.classList.toggle("on", facts.current.getBoundingClientRect().top < H * 0.92);
      }
      const n = Math.round(q * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    });
  }, []);

  const W = (list, k) => list.map((w, i) => <span key={k + i}><span className="w">{w}</span>{" "}</span>);

  return (
    <section id="about" ref={sec}>
      <div className="pin">
        <div className="aw">
          <figure className="arch" style={{ margin: 0 }}>
            <div className="bg" />
            <img src={asset("portrait.webp")} alt="Keerthana R." />
            <figcaption className="cap">Keerthana R. · Full stack developer</figcaption>
          </figure>
          <div>
            <div className="arow"><span className="lbl">About me</span></div>
            <p className="big" ref={big}>
              {W(plain1, "a")}<em>{W(accent, "b")}</em>{W(plain2, "c")}
            </p>
            <p className="about-p fade" ref={para}>
              I'm a final-year MCA student at G.T. College, Bangalore University. I build REST APIs with Java and Spring Boot, pair them with React.js front ends, and sharpen my DSA on LeetCode. I'm looking for Software Engineer and Java Full Stack Developer roles.
            </p>
            <div className="facts fade" ref={facts}>
              <div><b>8.04</b><span>MCA CGPA</span></div>
              <div><b>2025 – 2026</b><span>MCA, final year</span></div>
              <div><b>Bengaluru</b><span>Karnataka, India</span></div>
              <div><b>Available</b><span>Immediately</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
