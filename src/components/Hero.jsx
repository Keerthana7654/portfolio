import { useEffect, useRef } from "react";
import { onFrame, progress, clamp, lerp, ease, reduceMotion } from "../motion.js";
import { asset, heroStats } from "../data.js";

const portrait = asset("portrait.webp");

function MarqueeCards() {
  const cards = [
    <img src={asset("phishguard.webp")} alt="" />,
    <div className="gen red"><span className="sg">Keerthana</span><img src={portrait} alt="" /></div>,
    <div className="gen code">
      <u>public class</u> Keerthana {"{\n  "}<b>String</b>[] stack = {"{\n    "}<i>"Java"</i>, <i>"Spring Boot"</i>,{"\n    "}<i>"React"</i>, <i>"MySQL"</i> {"};\n  "}<b>boolean</b> tested = <u>true</u>;{"\n  "}<b>boolean</b> secured = <u>true</u>;{"\n}"}
    </div>,
    <img src={asset("moodplay.webp")} alt="" />,
    <div className="gen blk"><h4>I don't just write code.<br />I ship what's next.</h4><span className="mono" style={{ color: "#8e98bd" }}>3 deployed apps · JWT · Docker · CI/CD</span></div>,
    <img src={asset("taskflow.webp")} alt="" />,
  ];
  // Rendered twice so the CSS loop is seamless.
  return [...cards, ...cards].map((c, i) => <div className="mcard" key={i}>{c}</div>);
}

export default function Hero() {
  const sec = useRef(null), hero = useRef(null), panel = useRef(null), pcopy = useRef(null);
  const grid = useRef(null), outline = useRef(null), door = useRef(null), svg = useRef(null), statRefs = useRef([]);

  useEffect(() => {
    const done = new Set();
    const scramble = (el, s, i) => {
      if (done.has(i)) return;
      done.add(i);
      const b = el.querySelector("b"), t0 = performance.now();
      const fmt = (x) => Math.max(0, x).toFixed(s.d) + s.suf;
      if (reduceMotion) { b.textContent = fmt(s.v); return; }
      const step = (t) => {
        const k = clamp((t - t0) / 1300);
        if (k < 1) { b.textContent = fmt(s.v * ease(k) + (Math.random() - 0.5) * s.v * 0.6 * (1 - k)); requestAnimationFrame(step); }
        else b.textContent = fmt(s.v);
      };
      requestAnimationFrame(step);
    };

    const drawLines = (ax, ay, aw, ah) => {
      svg.current.innerHTML = statRefs.current.map((s) => {
        const r = s.getBoundingClientRect(), left = r.left + r.width / 2 < innerWidth / 2, on = s.classList.contains("on");
        const sx = left ? r.left + Math.min(r.width, 210) + 18 : r.left - 18, sy = r.top + 30;
        const tx = left ? ax - 4 : ax + aw + 4;
        const ty = clamp(sy + (sy < ay + ah / 2 ? 70 : -50), ay + aw * 0.45, ay + ah - 20);
        const mx = left ? sx + 40 : sx - 40;
        return `<path pathLength="1" d="M${sx},${sy} L${mx},${sy} L${tx},${ty}" style="stroke-dasharray:1;stroke-dashoffset:${on ? 0 : 1};transition:stroke-dashoffset 1s .2s"/><circle cx="${tx}" cy="${ty}" r="3" style="opacity:${on ? 1 : 0};transition:opacity .4s 1s"/>`;
      }).join("");
    };

    return onFrame(() => {
      const W = innerWidth, H = innerHeight, mob = W < 820;
      const p = progress(sec.current);
      // 1) blue panel rises  2) folds into an arch  3) arch empties to an outline
      const rise = ease(clamp((p - 0.03) / 0.2)), shrink = ease(clamp((p - 0.32) / 0.2)), fadeA = clamp((p - 0.8) / 0.12);
      const aw = Math.min(mob ? 250 : 310, W * 0.62), ah = Math.min(mob ? 360 : 440, H * 0.56);
      const ax = (W - aw) / 2, ay = (H - ah) / 2 + (mob ? 10 : 20);
      let t, s, b, R;
      if (shrink <= 0) { t = (1 - rise) * H; s = (1 - rise) * 20; b = 0; R = lerp(32, 0, rise); }
      else { t = lerp(0, ay, shrink); s = lerp(0, ax, shrink); b = lerp(0, H - ay - ah, shrink); R = lerp(0, aw / 2, shrink); }
      panel.current.style.clipPath = `inset(${t}px ${s}px ${b}px ${s}px round ${R}px ${R}px 0 0)`;
      panel.current.style.opacity = 1 - fadeA;
      // Inside the arch the copy shrinks to fit and sits in the arch's straight lower part, clear of the curve.
      const fit = (aw - (mob ? 44 : 64)) / 250;
      const dy = lerp(0, ay + (aw / 2 + ah) / 2 - H / 2 - 50, shrink);
      pcopy.current.style.transform = `translateY(${dy}px) scale(${lerp(mob ? 1.1 : 1.5, fit, shrink)})`;
      door.current.style.left = W / 2 + "px";
      door.current.style.top = ay + ah + 18 + "px";
      door.current.style.opacity = clamp((shrink - 0.85) / 0.15) * (1 - fadeA);
      pcopy.current.style.opacity = 1 - clamp((p - 0.74) / 0.08);
      hero.current.style.transform = `scale(${1 - rise * 0.06})`;
      hero.current.style.filter = `brightness(${1 - rise * 0.5})`;
      grid.current.style.opacity = shrink;
      Object.assign(outline.current.style, { left: ax + "px", top: ay + "px", width: aw + "px", height: ah + "px", borderRadius: `${aw / 2}px ${aw / 2}px 0 0`, opacity: fadeA });
      statRefs.current.forEach((el, i) => {
        if (p > 0.5 + i * 0.03) { el.classList.add("on"); scramble(el, heroStats[i], i); }
        else if (p < 0.48) { el.classList.remove("on"); done.delete(i); }
      });
      if (!mob && p > 0.45 && p < 1) drawLines(ax, ay, aw, ah);
      else if (svg.current.firstChild) svg.current.innerHTML = "";
    });
  }, []);

  return (
    <section id="home" ref={sec} aria-label="Introduction">
      <div className="pin">
        <div className="hero" ref={hero}>
          <div className="marquee" aria-hidden="true"><div className="track"><MarqueeCards /></div></div>
          <img className="portrait" src={portrait} alt="Keerthana R." />
          <div className="hcopy">
            <div className="mono">Hi, I'm Keerthana</div>
            <h1>Full-stack<br />Java Developer</h1>
            <p className="mquote">"I build <b>secure, tested</b> web apps, from the database schema to the last pixel."</p>
            <a className="pill" href="#work"><b>→</b>See my work</a>
          </div>
          <div className="quote">"I build <b>secure, tested</b> web apps, from the database schema to the last pixel."<span className="sg">Keerthana</span></div>
          <div className="cue mono">Scroll</div>
        </div>
        <div className="grid" ref={grid} />
        <div className="outline" ref={outline} />
        <div className="panel" ref={panel}>
          <div className="pcopy" ref={pcopy}>
            <div className="lbl">Why me</div>
            <h2>Code that earns real results</h2>
            <p>Every project gets careful thinking, clean execution and tests that prove it works. 3 deployed full-stack apps, each with JWT security, Docker and CI/CD.</p>
            <span className="sg">Keerthana</span>
          </div>
        </div>
        <div className="door mono" ref={door}>Scroll to open the door</div>
        <svg className="lines" ref={svg} aria-hidden="true" />
        {heroStats.map((s, i) => (
          <div key={s.cls} className={`stat ${s.cls}`} ref={(el) => (statRefs.current[i] = el)}>
            <b>{(0).toFixed(s.d)}</b><span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
