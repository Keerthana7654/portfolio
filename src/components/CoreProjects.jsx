import { useEffect, useRef, useState } from "react";
import { onFrame, progress, scrollToY } from "../motion.js";
import { projects } from "../data.js";

const core = projects.slice(0, 3);

const Bar = ({ label }) => (
  <div className="sbar"><i /><i /><i /><span>{label}</span></div>
);
const Foot = ({ k, v, w, note }) => (
  <div className="foot">
    <div><div className="mono" style={{ fontSize: 9, color: "#c9d2f2" }}>{k}</div><b>{v}</b></div>
    <div className="bar" style={{ "--w": w }}><i /></div>
    <small>{note}</small>
  </div>
);

// Illustrative mock screens for each project.
const screens = {
  phishguard: (
    <>
      <Bar label="PhishGuard · link scan" />
      <div className="sx">
        <div className="col">
          <div className="row"><div><small>paypa1-secure-login.co/verify</small>Typosquat of paypal.com</div><span className="chip r">Phishing</span></div>
          <div className="row"><div><small>onlinesbi.sbi</small>Verified bank domain</div><span className="chip g">Safe</span></div>
          <div className="row"><div><small>short link → redirect</small>Resolved server-side</div><span className="chip b">Checked</span></div>
          <div className="row"><div><small>Clients</small>Extension · Android · Web</div><span className="chip">Same score</span></div>
        </div>
        <div className="col">
          <div className="ring">
            <svg viewBox="0 0 100 100"><circle className="tr" cx="50" cy="50" r="45" /><circle className="fg" cx="50" cy="50" r="45" style={{ "--o": 23 }} /></svg>
            <b>92</b>
          </div>
          <div style={{ textAlign: "center", font: "10px var(--mono)", color: "#8a8670", letterSpacing: ".1em" }}>RISK SCORE</div>
        </div>
      </div>
      <Foot k="Bank tests" v="31/31" w="100%" note="Zero false positives across 19 banks." />
    </>
  ),
  taskflow: (
    <>
      <Bar label="TaskFlow · sprint board" />
      <div className="kb">
        <div><h6>To do</h6><p>Admin audit view</p><p>Flyway V7</p></div>
        <div><h6>Doing</h6><p className="d">RBAC on /tasks</p><p>Rate limits</p></div>
        <div><h6>Done</h6><p>JWT refresh</p><p>BCrypt hashing</p><p>Docker Compose</p></div>
      </div>
      <div className="pipe">
        <span className="chip g">✓ build</span><span className="chip g">✓ 24 JUnit tests</span><span className="chip g">✓ flyway validate</span><span className="chip g">✓ docker</span>
      </div>
      <Foot k="Pipeline" v="Passing" w="100%" note="0 repeat failures · 0 unauthorized-access defects" />
    </>
  ),
  moodplay: (
    <>
      <Bar label="MoodPlay · emotion scanner" />
      <div className="sx">
        <div className="cam"><span>Detecting…</span><u /></div>
        <div className="col bars">
          {[["Happy", 82, "#f2b33d"], ["Calm", 46, "#6d9ff2"], ["Angry", 9, "#e2554a"], ["Sad", 6, "#8b7bd8"]].map(([l, v, c]) => (
            <div key={l}>{l}<i style={{ "--w": v + "%", "--c": c }} />{(v / 100).toFixed(2)}</div>
          ))}
        </div>
      </div>
      <Foot k="Latency" v="< 300ms" w="78%" note="~40% fewer false positives than baseline" />
    </>
  ),
};

export default function CoreProjects() {
  const sec = useRef(null);
  const [i, setI] = useState(0);

  useEffect(() => onFrame(() => {
    setI(Math.min(core.length - 1, Math.floor(progress(sec.current) * core.length)));
  }), []);

  const jump = (k) => {
    const el = sec.current, total = el.offsetHeight - innerHeight;
    scrollToY(el.offsetTop + (total * (k + 0.5)) / core.length);
  };
  const p = core[i];

  return (
    <section id="projects" ref={sec} aria-label="Core projects">
      <div className="pin">
        <div className="pw">
          <div className="ptext">
            <span className="lbl">Core projects</span>
            {/* key re-mounts the block so the entrance animation replays */}
            <div className="anim" key={p.id}>
              <div className="mono pk">{p.area} · {p.date}</div>
              <h2>{p.name}</h2>
              <p className="tagl">{p.tag}</p>
              <div>
                <div className="mono res-l">The result</div>
                <p className="r">{p.result}</p>
                <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              <div>
                <div className="dash">{core.map((c, k) => <i key={c.id} className={k === i ? "on" : ""} />)}</div>
                <div className="tech">{p.tech}</div>
              </div>
              <div className="plinks">
                <a className="pill dark" href={p.demo} target="_blank" rel="noopener noreferrer">View live<b>↗</b></a>
                {p.src && <a className="pill dark" href={p.src} target="_blank" rel="noopener noreferrer">Source<b>↗</b></a>}
              </div>
              <div className="tabs">
                {core.map((c, k) => (
                  <button key={c.id} className={k === i ? "on" : ""} onClick={() => jump(k)}>0{k + 1} {c.name}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="device">
            {core.map((c, k) => <div key={c.id} className={`screen${k === i ? " on" : ""}`}>{screens[c.id]}</div>)}
          </div>
        </div>
      </div>
    </section>
  );
}
