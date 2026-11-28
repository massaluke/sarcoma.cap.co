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
  collideDist: 80, // px: emus closer than this sync up
  spread: { x: 60, y: 30 }, // px: how far synced emus sit from their leader
};

const rand = ([a, b]) => a + Math.random() * (b - a);

// Shared by every emu, so new ones know where the cursor is immediately.
const mouse = { x: null, y: null };
if (typeof window !== "undefined") {
  window.addEventListener(
    "mousemove",
    (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    },
    { passive: true },
  );
}

// Every mounted emu registers here so they can see each other.
const registry = new Set();
let nextId = 0;

export default function Emu({ firstDelayMs = CFG.firstDelayMs }) {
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

    // `me.s` exposes this emu's state to the others.
    const me = { id: nextId++, s: null };
    registry.add(me);

    let timer = 0;
    let raf = 0;
    // x, y = where the beak is (viewport px). dir: 1 faces right, -1 faces left.
    // follow: the emu this one is synced to (or null). leaderS: that emu's state
    // object at the time we synced, so we notice when its visit ends.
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

    // Hide and schedule the next visit. Also used when a leader runs off,
    // which resets every emu that was synced to it.
    const finish = () => {
      wrap.style.visibility = "hidden";
      s = null;
      me.s = null;
      timer = setTimeout(visit, rand(CFG.gapMs));
    };

    const spread = (st) => {
      st.offX = (Math.random() * 2 - 1) * CFG.spread.x;
      st.offY = (Math.random() * 2 - 1) * CFG.spread.y;
    };

    // Does emu `a` lead emu `b`? A running-off emu wins, then the lower id.
    const leads = (a, b) => {
      const ra = a.s.mode === "off" ? 1 : 0;
      const rb = b.s.mode === "off" ? 1 : 0;
      return ra !== rb ? ra > rb : a.id < b.id;
    };

    const syncWith = (leader) => {
      // Anyone already synced to me now syncs to the new leader instead.
      registry.forEach((o) => {
        if (o.s && o.s.follow === me) {
          o.s.follow = leader;
          o.s.leaderS = leader.s;
          spread(o.s);
        }
      });
      s.follow = leader;
      s.leaderS = leader.s;
      spread(s);
    };

    const tick = (now) => {
      const dt = Math.min((now - s.last) / 1000, 0.05);
      s.last = now;

      // Look for a collision with another independent emu that outranks us.
      // Pecking emus never sync, so they stay separate until they run off.
      if (!s.follow && s.mode !== "peck") {
        for (const o of registry) {
          if (o === me || !o.s || o.s.follow || o.s.mode === "peck") continue;
          const close = Math.hypot(o.s.x - s.x, o.s.y - s.y) < CFG.collideDist;
          if (close && leads(o, me)) {
            syncWith(o);
            break;
          }
        }
      }

      // Synced: copy the leader until it runs off screen, then reset.
      if (s.follow) {
        const L = s.follow.s;
        if (!L || L !== s.leaderS) {
          finish();
          return;
        }
        s.x = L.x + s.offX;
        s.y = L.y + s.offY;
        s.dir = L.dir;
        if (L.mode === "peck") {
          // Leader reached the cursor: unsync and peck on our own, with a
          // random head start so the pecks don't line up.
          s.follow = null;
          s.leaderS = null;
          s.mode = "peck";
          s.t0 = now - Math.random() * 600;
          s.frame = "halfBend";
          // fall through to the normal peck logic below
        } else {
          s.frame = L.frame;
          s.mode = "follow";
          draw();
          raf = requestAnimationFrame(tick);
          return;
        }
      }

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
        if (t >= CFG.peckMs * rand([0.8, 1.2])) {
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
        follow: null,
        leaderS: null,
        offX: 0,
        offY: 0,
      };
      me.s = s;
      draw();
      wrap.style.visibility = "visible";
      raf = requestAnimationFrame(tick);
    }

    timer = setTimeout(visit, rand(firstDelayMs));

    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      registry.delete(me);
      me.s = null; // anything synced to this emu resets
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
