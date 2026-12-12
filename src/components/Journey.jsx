import { useEffect, useRef, useState } from "react";
import { reduceMotion } from "../motion.js";
import { achievements, certs, certWall, timeline, job, asset } from "../data.js";

/** Rolling odometer: each digit column slides to its value. */
function Odometer({ value }) {
  const digits = value.split("");
  return [0, 1, 2].map((k) => {
    const d = digits[k - (3 - digits.length)];
    return (
      <div key={k} className="col" style={{ display: d === undefined ? "none" : undefined, transform: d === undefined ? undefined : `translateY(${-d}em)` }}>
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <span key={n}>{n}</span>)}
      </div>
    );
  });
}

export default function Journey() {
  const [i, setI] = useState(0);
  const odo = useRef(null);

  useEffect(() => {
    if (reduceMotion) return;
    let visible = false;
    const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0.3 });
    io.observe(odo.current);
    const t = setInterval(() => { if (visible) setI((x) => (x + 1) % achievements.length); }, 2600);
    return () => { clearInterval(t); io.disconnect(); };
  }, []);

  const a = achievements[i];

  return (
    <section id="journey">
      <div className="jw">
        <div className="jhead"><span className="lbl">Recognition</span><h2>The numbers, <em>and the paper</em></h2></div>
        <div className="rec">
          <div>
            <div className="mono odo-k">0{i + 1} / 0{achievements.length} · Achievements</div>
            <div className="odo" ref={odo} aria-live="polite"><Odometer value={a.v} /><div className="sup">{a.sup}</div></div>
            <div className="odo-c">{a.c}</div>
            <div className="mono odo-s">{a.s}</div>
          </div>
          <div className="certs">
            <div className="mono"><span>Certifications &amp; awards</span><span>0{certs.length}</span></div>
            <ol>
              {certs.map((c, k) => (
                <li key={c.t}>
                  <small>0{k + 1}</small>
                  <div><b>{c.t}</b><span>{c.s}</span></div>
                  {c.href ? <a href={c.href} target="_blank" rel="noopener noreferrer">View ↗</a> : <span />}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="wall">
          <div className="mono"><span>The paper · tap to open</span><span>{certWall.length}</span></div>
          <div className="wall-row">
            {certWall.map((c) => (
              <a key={c.img} className={"pcard" + (c.tall ? " tall" : "") + (c.dark ? " dark" : "")} href={c.href || asset("certs/" + c.img)} target="_blank" rel="noopener noreferrer">
                <span className="pimg"><img src={asset("certs/" + c.img)} alt={c.t} loading="lazy" /></span>
                <small>{c.k}</small>
                <b>{c.t}</b>
              </a>
            ))}
          </div>
        </div>

        <div className="tl">
          <span className="lbl">Journey</span>
          <h3>From first class to <em>first deploy</em></h3>
          <div className="tline">
            {timeline.map((t) => (
              <div key={t.t} className={t.now ? "now" : undefined}><small>{t.when}</small><b>{t.t}</b><span>{t.s}</span></div>
            ))}
          </div>
        </div>

        <article className="job">
          <div>
            <span className="lbl">Experience</span>
            <h4>{job.role}</h4>
            <div className="meta">{job.company} · {job.when}<br />{job.team}</div>
          </div>
          <div>
            <ul>{job.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="jn">{job.nums.map(([n, l]) => <div key={l}><b>{n}</b><span>{l}</span></div>)}</div>
          </div>
        </article>
      </div>
    </section>
  );
}
