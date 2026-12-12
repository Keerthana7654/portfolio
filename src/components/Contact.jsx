import { useState } from "react";
import { profile } from "../data.js";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [note, setNote] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  // No backend: opens the visitor's email app with the message filled in.
  const submit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = form;
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email) || !message.trim()) {
      setNote("Please add your name, a valid email and a message.");
      return;
    }
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject || "Hello from your portfolio")}&body=${encodeURIComponent(body)}`;
    setNote(`Your email app should open with the message ready. If it does not, write to ${profile.email}.`);
  };

  return (
    <section id="contact">
      <div className="cw">
        <span className="lbl">Contact</span>
        <h2>Let's build something <em>worth shipping</em></h2>
        <p>Open to full-time roles, internships and collaboration. Whether you're a recruiter, a startup or a fellow developer, I reply within 24 hours.</p>
        <div className="cg">
          <div>
            <div className="info">
              <div><small>Email</small><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
              <div><small>Location</small><span>{profile.location}</span></div>
              <div><small>Response</small><span>Within 24 hours</span></div>
            </div>
            <div className="soc">
              {profile.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
            </div>
          </div>
          <form onSubmit={submit} noValidate>
            <div className="two">
              <label>Name<input value={form.name} onChange={set("name")} placeholder="Your name" autoComplete="name" /></label>
              <label>Email<input type="email" value={form.email} onChange={set("email")} placeholder="your@email.com" autoComplete="email" /></label>
            </div>
            <label>Subject<input value={form.subject} onChange={set("subject")} placeholder="Job opportunity / Collaboration / General" /></label>
            <label>Message<textarea value={form.message} onChange={set("message")} placeholder="Tell me about the role or opportunity..." /></label>
            <button className="pill" type="submit" style={{ justifySelf: "start" }}><b>→</b>Send message</button>
            <p id="note" role="status">{note}</p>
          </form>
        </div>
        <div className="giant" aria-hidden="true">Keerthana <em>R.</em></div>
      </div>
    </section>
  );
}
