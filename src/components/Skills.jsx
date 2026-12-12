import { useEffect, useRef } from "react";
import { onFrame, clamp, lerp, ease } from "../motion.js";
import { skills } from "../data.js";

/** Glossy skill bubbles with simple 2D physics: drag, flick, or tap empty space to scatter. */
export default function Skills() {
  const pitRef = useRef(null), blob = useRef(null), blobI = useRef(null);

  useEffect(() => {
    const pit = pitRef.current;
    let balls = [], running = false, drag = null, built = false, raf = 0, lastW = 0;

    const build = () => {
      pit.innerHTML = ""; balls = []; built = true; lastW = pit.clientWidth;
      const Wp = pit.clientWidth, k = clamp(Wp / 1300, 0.62, 1);
      skills.forEach(([label, type, r0], i) => {
        const r = r0 * k * 1.05, el = document.createElement("div");
        el.className = "ball " + type; el.textContent = label;
        el.style.cssText = `width:${2 * r}px;height:${2 * r}px;font-size:${clamp(r / 3.3, 10, 14)}px`;
        pit.appendChild(el);
        balls.push({ el, r, x: r + Math.random() * (Wp - 2 * r), y: -r - Math.random() * 900 - i * 12, vx: (Math.random() - 0.5) * 3, vy: 0 });
      });
    };

    const tick = () => {
      const Wp = pit.clientWidth, Hp = pit.clientHeight;
      for (const b of balls) {
        if (drag && b === drag.b) continue;
        b.vy += 0.42; b.vx *= 0.994; b.vy *= 0.994; b.x += b.vx; b.y += b.vy;
        if (b.x < b.r) { b.x = b.r; b.vx *= -0.55; }
        if (b.x > Wp - b.r) { b.x = Wp - b.r; b.vx *= -0.55; }
        if (b.y > Hp - b.r) { b.y = Hp - b.r; b.vy *= -0.3; b.vx *= 0.9; }
      }
      for (let it = 0; it < 3; it++)
        for (let i = 0; i < balls.length; i++)
          for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i], c = balls[j], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 0.01, m = a.r + c.r;
            if (d < m) {
              const o = (m - d) / 2, nx = dx / d, ny = dy / d;
              const fa = drag && a === drag.b ? 0 : 1, fc = drag && c === drag.b ? 0 : 1, tot = fa + fc || 1;
              a.x -= (nx * o * 2 * fa) / tot; a.y -= (ny * o * 2 * fa) / tot;
              c.x += (nx * o * 2 * fc) / tot; c.y += (ny * o * 2 * fc) / tot;
              const rv = (c.vx - a.vx) * nx + (c.vy - a.vy) * ny;
              if (rv < 0) {
                const imp = -rv * 0.5;
                if (fa) { a.vx -= imp * nx; a.vy -= imp * ny; }
                if (fc) { c.vx += imp * nx; c.vy += imp * ny; }
              }
            }
          }
      for (const b of balls) b.el.style.transform = `translate(${b.x - b.r}px,${b.y - b.r}px)`;
      if (running) raf = requestAnimationFrame(tick);
    };

    const down = (e) => {
      const rc = pit.getBoundingClientRect(), px = e.clientX - rc.left, py = e.clientY - rc.top;
      const el = e.target.closest(".ball");
      if (!el) {
        for (const b of balls) {
          const dx = b.x - px, dy = b.y - py, d = Math.hypot(dx, dy) || 1, f = Math.max(0, 1 - d / 500) * 26;
          b.vx += (dx / d) * f; b.vy += (dy / d) * f - f * 0.4;
        }
        return;
      }
      const b = balls.find((x) => x.el === el);
      drag = { b, ox: px - b.x, oy: py - b.y, lx: e.clientX, ly: e.clientY };
      el.setPointerCapture(e.pointerId); e.preventDefault();
    };
    const move = (e) => {
      if (!drag) return;
      const rc = pit.getBoundingClientRect(), b = drag.b;
      b.x = clamp(e.clientX - rc.left - drag.ox, b.r, pit.clientWidth - b.r);
      b.y = clamp(e.clientY - rc.top - drag.oy, b.r, pit.clientHeight - b.r);
      b.vx = (e.clientX - drag.lx) * 0.9; b.vy = (e.clientY - drag.ly) * 0.9;
      drag.lx = e.clientX; drag.ly = e.clientY;
    };
    const up = () => { drag = null; };
    pit.addEventListener("pointerdown", down);
    pit.addEventListener("pointermove", move);
    pit.addEventListener("pointerup", up);
    pit.addEventListener("pointercancel", up);

    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !built) build();
      const was = running;
      running = en.isIntersecting;
      if (running && !was) raf = requestAnimationFrame(tick);
    }, { threshold: 0.15 });
    io.observe(pit);
    const ro = new ResizeObserver(() => { if (built && Math.abs(pit.clientWidth - lastW) > 120) build(); });
    ro.observe(pit);

    // Blue wave that rises into the next section.
    const off = onFrame(() => {
      const bl = blob.current.getBoundingClientRect(), H = innerHeight;
      const bq = clamp((H - bl.top) / (bl.height + H * 0.25));
      blobI.current.style.transform = `translateY(${(1 - ease(bq)) * 100}%) scaleX(${lerp(0.7, 1.15, bq)})`;
    });

    return () => {
      running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); off();
      pit.removeEventListener("pointerdown", down); pit.removeEventListener("pointermove", move);
      pit.removeEventListener("pointerup", up); pit.removeEventListener("pointercancel", up);
      pit.innerHTML = "";
    };
  }, []);

  return (
    <section id="skills">
      <div className="sw">
        <div className="shead">
          <div className="arow"><span className="lbl" style={{ color: "#4c5680" }}>Skills</span></div>
          <h2>The stack, <em>in your hands</em></h2>
          <div className="legend">
            <span><i style={{ background: "#141b45" }} />Languages · Data</span>
            <span><i style={{ background: "#7aa7f4" }} />Frameworks · Tools</span>
            <span><i style={{ border: "1px solid #9aa2c0" }} />Practices · Core</span>
            <small>Flick them around, or tap empty space</small>
          </div>
        </div>
      </div>
      <div className="pit" id="pit" ref={pitRef} aria-label="Interactive skills bubbles" />
      <div className="blob" id="blob" ref={blob}><i ref={blobI} /></div>
    </section>
  );
}
