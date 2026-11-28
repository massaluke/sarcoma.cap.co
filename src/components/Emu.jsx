import { useEffect, useRef } from "react";
import legLeft from "../assets/emu/leg-left.svg";
import legRight from "../assets/emu/leg-right.svg";
import halfBend from "../assets/emu/half-bend.svg";
import peck from "../assets/emu/peck.svg";

// Replace the files in /public/emu/ with your own art (or change the paths here).
// Every frame should face RIGHT, share the same canvas size, be transparent,
// and have the feet at the bottom edge. The component flips it to run left.
const FRAMES = {
  legLeft: legLeft,
  legRight: legRight,
  halfBend: halfBend,
  peck: peck,
};

const CFG = {
  size: 140, // px: emu image width and height on screen
  beak: { x: 0.87, y: 0.95 }, // beak tip inside the peck image (0 to 1), facing right
  runInSpeed: 600, // px per second while chasing the cursor
  runOffSpeed: 850, // px per second when leaving
  stepMs: 110, // time each running frame is shown
  peckMs: 2000, // how long it pecks
  peckFlipMs: 90, // halfBend <-> peck swap speed while pecking
  firstDelayMs: [1000, 3000], // wait before the first visit
  gapMs: [5000, 10000], // wait between visits
};

const rand = ([a, b]) => a + Math.random() * (b - a);

export default function Emu() {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    // Skip on touch devices (no cursor) and for people who prefer reduced motion.
    const hasCursor = window.matchMedia("(pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hasCursor || reduceMotion) return;

    const wrap = wrapRef.current;
    const img = imgRef.current;
    const { size, beak } = CFG;

    // Preload so frames never flicker.
    Object.values(FRAMES).forEach((src) => {
      const i = new Image();
      i.src = src;
    });

    const mouse = { x: null, y: null };
    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let timer = 0;
    let raf = 0;
    // x, y = where the beak is (viewport px). dir: 1 faces right, -1 faces left.
    let s = null;

    const draw = () => {
      const left = s.x - size * (s.dir === 1 ? beak.x : 1 - beak.x);
      const top = s.y - size * beak.y;
      wrap.style.transform = `translate(${left}px, ${top}px)`;
      img.style.transform = s.dir === 1 ? "none" : "scaleX(-1)";
      if (img.dataset.frame !== s.frame) {
        img.src = FRAMES[s.frame];
        img.dataset.frame = s.frame;
      }
    };

    const runFrame = (now) => (Math.floor(now / CFG.stepMs) % 2 ? "legLeft" : "legRight");

    const finish = () => {
      wrap.style.visibility = "hidden";
      s = null;
      timer = setTimeout(visit, rand(CFG.gapMs));
    };

    const tick = (now) => {
      const dt = Math.min((now - s.last) / 1000, 0.05);
      s.last = now;

      if (s.mode === "in") {
        // Chase the live cursor position.
        const dx = mouse.x - s.x;
        const dy = mouse.y - s.y;
        const dist = Math.hypot(dx, dy);
        const step = CFG.runInSpeed * dt;
        if (dist <= step) {
          s.x = mouse.x;
          s.y = mouse.y;
          s.mode = "peck";
          s.t0 = now;
          s.frame = "halfBend";
        } else {
          s.x += (dx / dist) * step;
          s.y += (dy / dist) * step;
          if (Math.abs(dx) > 8) s.dir = dx > 0 ? 1 : -1;
          s.frame = runFrame(now);
        }
      } else if (s.mode === "peck") {
        const t = now - s.t0;
        if (t >= CFG.peckMs) {
          s.mode = "off";
          // Run off the nearest side of the screen.
          s.dir = s.x < window.innerWidth / 2 ? -1 : 1;
        } else {
          s.frame = Math.floor(t / CFG.peckFlipMs) % 2 ? "peck" : "halfBend";
        }
      }

      if (s.mode === "off") {
        s.x += s.dir * CFG.runOffSpeed * dt;
        s.frame = runFrame(now);
        const margin = size * 1.1;
        if (s.x < -margin || s.x > window.innerWidth + margin) {
          finish();
          return;
        }
      }

      draw();
      raf = requestAnimationFrame(tick);
    };

    function visit() {
      // Wait until the cursor has been seen at least once.
      if (mouse.x === null) {
        timer = setTimeout(visit, 500);
        return;
      }
      const fromLeft = Math.random() < 0.5;
      s = {
        mode: "in",
        x: fromLeft ? -size * 1.1 : window.innerWidth + size * 1.1,
        y: mouse.y,
        dir: fromLeft ? 1 : -1,
        frame: "legLeft",
        last: performance.now(),
        t0: 0,
      };
      draw();
      wrap.style.visibility = "visible";
      raf = requestAnimationFrame(tick);
    }

    timer = setTimeout(visit, rand(CFG.firstDelayMs));

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: CFG.size,
        height: CFG.size,
        pointerEvents: "none",
        zIndex: 9999,
        visibility: "hidden",
        willChange: "transform",
      }}
    >
      <img
        ref={imgRef}
        src={FRAMES.legLeft}
        data-frame="legLeft"
        alt=""
        draggable="false"
        style={{ width: "100%", height: "100%", display: "block", userSelect: "none" }}
      />
    </div>
  );
}
