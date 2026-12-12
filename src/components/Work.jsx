import { useEffect, useRef, useState } from "react";
import { onFrame, progress, clamp, lerp, ease, scrollToY, scrollToEl } from "../motion.js";
import { projects } from "../data.js";

function InternshipCard() {
  return (
    <div className="desk">
      <aside><i /><i /><i /><i /><i /></aside>
      <main>
        <h5>Ticket management platform</h5>
        <div className="roles"><span>Admin</span><span>Agent</span><span>Customer</span></div>
        <div className="tix">
          <div>POST /api/tickets<u className="u3">201</u></div>
          <div>PATCH /tickets/:id/assign<u className="u2">agent</u></div>
          <div>GET /tickets?status=open<u className="u3">200</u></div>
          <div>DELETE /tickets/:id<u className="u1">admin only</u></div>
        </div>
      </main>
    </div>
  );
}

export default function Work() {
  const sec = useRef(null), cinema = useRef(null), glow = useRef(null), cards = useRef([]);
  const pos = useRef(0);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [out, setOut] = useState(false);

  // Fade the caption out, swap it, fade back in.
  useEffect(() => {
    if (active === shown) return;
    setOut(true);
    const t = setTimeout(() => { setShown(active); setOut(false); }, 200);
    return () => clearTimeout(t);
  }, [active, shown]);

  useEffect(() => onFrame(() => {
    const W = innerWidth, H = innerHeight, mob = W < 820;
    const wq = progress(sec.current), open = ease(clamp(wq / 0.18));
    // Arch "portal" grows until the cinema fills the screen.
    const cw0 = Math.min(mob ? 220 : 280, W * 0.5), ch0 = Math.min(mob ? 320 : 390, H * 0.5);
    const cw = lerp(cw0, Math.max(W, H) * 2.4, open), ch = lerp(ch0, H * 2.6, open);
    const ct = (H - ch) / 2, cs = (W - cw) / 2;
    cinema.current.style.clipPath = `inset(${ct}px ${cs}px ${H - ct - ch}px ${cs}px round ${cw / 2}px ${cw / 2}px 0 0)`;
    Object.assign(glow.current.style, { left: cs + "px", top: ct + "px", width: cw + "px", height: ch + "px", borderRadius: `${cw / 2}px ${cw / 2}px 0 0`, opacity: 1 - open });
    // Coverflow position follows scroll.
    pos.current = clamp((wq - 0.2) / 0.74) * (projects.length - 1);
    const cardW = cards.current[0]?.offsetWidth || 600;
    cards.current.forEach((c, i) => {
      const d = i - pos.current, ad = Math.abs(d);
      c.style.transform = `translateX(${d * cardW * (mob ? 0.55 : 0.72)}px) translateZ(${-ad * 260}px) rotateY(${clamp(-d * 36, -60, 60)}deg)`;
      c.style.opacity = ad > 2.6 ? 0 : 1 - ad * 0.28;
      c.style.zIndex = 100 - Math.round(ad * 10);
      c.style.filter = `brightness(${1 - Math.min(ad, 1) * 0.45})`;
    });
    setActive(Math.round(pos.current));
  }), []);

  const yFor = (k) => {
    const el = sec.current, total = el.offsetHeight - innerHeight;
    return el.offsetTop + total * (0.2 + (0.74 * k) / (projects.length - 1));
  };
  const go = (dir) => scrollToY(yFor(clamp(Math.round(pos.current) + dir, 0, projects.length - 1)));
  const clickCard = (i) => {
    if (i !== Math.round(pos.current)) return scrollToY(yFor(i));
    const p = projects[i];
    if (p.demo.startsWith("#")) scrollToEl(p.demo);
    else window.open(p.demo, "_blank", "noopener");
  };

  const p = projects[shown];
  const internal = p.demo.startsWith("#");

  return (
    <section id="work" ref={sec} aria-label="Selected work">
      <div className="pin">
        <div className="wbg" />
        <div className="archglow" ref={glow} />
        <div className="cinema" ref={cinema}>
          <div className="ctop">
            <span className="lbl">Selected work</span>
            <span className="mid lbl">Now screening</span>
            <span className="count">0{active + 1}<small>/ 0{projects.length}</small></span>
          </div>
          <div className="stage3d">
            {projects.map((pr, i) => (
              <div key={pr.id} className="wcard" ref={(el) => (cards.current[i] = el)} onClick={() => clickCard(i)}>
                {pr.img ? <img src={pr.img} alt={`${pr.name} screenshot`} /> : <InternshipCard />}
              </div>
            ))}
          </div>
          <div className="cbot">
            <div className={`swap${out ? " out" : ""}`}><div className="mono">{p.kind}</div><h3>{p.name}</h3></div>
            <p className={`swap${out ? " out" : ""}`}>{p.desc}</p>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              <div className="arrows">
                <button onClick={() => go(-1)} aria-label="Previous project">←</button>
                <button onClick={() => go(1)} aria-label="Next project">→</button>
              </div>
              <a className="pill dark" href={p.demo} target={internal ? undefined : "_blank"} rel="noopener noreferrer">
                {internal ? "Read more" : "View live"}<b>↗</b>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
