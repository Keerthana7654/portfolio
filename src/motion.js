// Shared animation helpers: one requestAnimationFrame loop drives smooth scroll
// (Lenis) and every scroll-linked effect, so all sections stay in sync.
import Lenis from "lenis";

export const reduceMotion =
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (t) => t * t * (3 - 2 * t);

/** Progress (0 → 1) of a tall pinned section as it scrolls past. */
export const progress = (el) => {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / (el.offsetHeight - window.innerHeight));
};

const callbacks = new Set();
let lenis = null;
let running = false;

function loop(time) {
  if (lenis) lenis.raf(time);
  callbacks.forEach((cb) => cb(time));
  requestAnimationFrame(loop);
}

export function startMotion() {
  if (running) return;
  running = true;
  if (!reduceMotion) {
    try {
      lenis = new Lenis({ lerp: 0.09, autoRaf: false });
    } catch {
      lenis = null;
    }
  }
  requestAnimationFrame(loop);
}

/** Register a per-frame callback; returns an unsubscribe function. */
export function onFrame(cb) {
  callbacks.add(cb);
  return () => callbacks.delete(cb);
}

export function scrollToY(y) {
  if (lenis) lenis.scrollTo(y, { duration: 1.2 });
  else window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
}

export function scrollToEl(sel) {
  const el = typeof sel === "string" ? document.querySelector(sel) : sel;
  if (el) scrollToY(el.getBoundingClientRect().top + window.scrollY);
}
