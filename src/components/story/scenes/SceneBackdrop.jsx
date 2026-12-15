"use client";
import { motion } from "motion/react";

// Animated backdrops for chapter tableaux. Each is an SVG stage (viewBox
// 800 x 350) in the gallery palette, with gold line work over a painted sky.
// Loops are slow and quiet so they never compete with the text; the global
// MotionConfig turns movement off for readers who prefer reduced motion.

const GOLD = "#C8A45A";
const PAPER = "#F9F5EB";
const INK = "#1D1915";

// Rounded so server and browser render identical numbers.
const r = (n) => Math.round(n * 100) / 100;
const seeded = (i, salt = 1) => {
  const x = Math.sin(i * 12.9898 * salt + 78.233) * 43758.5453;
  return r(x - Math.floor(x));
};

const skies = {
  dawn: ["#2B467A", "#C6D0E2", "#E9CD8E", "#F3E6C4"],
  river: ["#C6D0E2", "#B7C6B0", "#7F9E90", "#48685A"],
  storm: ["#141210", "#2A2E3A", "#2B467A", "#4A4F5C"],
  arrows: ["#E9D9B0", "#D9BD7E", "#B4925A", "#7A5E3A"],
  arena: ["#F3E6C4", "#E2C786", "#C8A45A", "#7E2A30"],
  cave: ["#0D0B0A", "#1D1915", "#2A2420", "#3A3029"],
  sea: ["#C6D0E2", "#7E95C0", "#2B467A", "#172848"],
  fire: ["#1D1915", "#4A1A1E", "#7E2A30", "#C8643A"],
  night: ["#0E1424", "#172848", "#2B467A", "#3B5486"],
  web: ["#F3E6C4", "#E9D9B0", "#C6D0E2", "#B7C6B0"],
  stone: ["#D8D2C4", "#B9B2A3", "#968E80", "#6F685C"],
};

function Sky({ scene }) {
  const [a, b, c, d] = skies[scene] ?? skies.dawn;
  return (
    <>
      <defs>
        <linearGradient id={`sky-${scene}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="0.45" stopColor={b} />
          <stop offset="0.8" stopColor={c} />
          <stop offset="1" stopColor={d} />
        </linearGradient>
      </defs>
      <rect width="800" height="350" fill={`url(#sky-${scene})`} />
    </>
  );
}

const loop = (duration, extra = {}) => ({ duration, repeat: Infinity, ease: "easeInOut", ...extra });

function Dawn() {
  return (
    <g>
      <motion.g
        initial={{ y: 120 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 2.4, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <motion.g style={{ originX: "400px", originY: "250px" }} animate={{ rotate: 360 }} transition={{ duration: 120, repeat: Infinity, ease: "linear" }}>
          {Array.from({ length: 24 }).map((_, i) => {
            const ang = (i / 24) * Math.PI * 2;
            return (
              <line key={i} x1={r(400 + Math.cos(ang) * 90)} y1={r(250 + Math.sin(ang) * 90)} x2={r(400 + Math.cos(ang) * (i % 2 ? 260 : 340))} y2={r(250 + Math.sin(ang) * (i % 2 ? 260 : 340))} stroke={GOLD} strokeWidth={i % 2 ? 1 : 2} strokeOpacity="0.7" />
            );
          })}
        </motion.g>
        <motion.circle cx="400" cy="250" r="150" fill="#F3E6C4" animate={{ opacity: [0.15, 0.45, 0.15], r: [140, 175, 140] }} transition={loop(4)} />
        <motion.circle cx="400" cy="250" r="78" fill="#E9B95A" stroke={GOLD} strokeWidth="3" animate={{ r: [78, 82, 78] }} transition={loop(5)} />
        <circle cx="400" cy="250" r="62" fill="none" stroke={PAPER} strokeOpacity="0.6" />
      </motion.g>
      <path d="M0 270 C160 250 260 285 400 268 C540 252 660 282 800 262 L800 350 L0 350 Z" fill="#7E6A44" />
      <path d="M0 300 C180 282 300 312 420 298 C560 284 680 310 800 296 L800 350 L0 350 Z" fill="#5C4C32" />
      {[120, 210, 610, 700].map((x, i) => (
        <motion.path key={x} d={`M${x} 90 q10 -8 20 0 q10 -8 20 0`} stroke={INK} strokeWidth="2" fill="none" animate={{ x: [0, 30, 0], y: [0, -6, 0] }} transition={loop(9 + i * 2)} />
      ))}
    </g>
  );
}

function Waves({ color = PAPER, y0 = 230, rows = 5, gap = 22, speed = 8, opacity = 0.55 }) {
  return (
    <g>
      {Array.from({ length: rows }).map((_, i) => (
        <motion.path
          key={i}
          d={`M-100 ${y0 + i * gap} ${Array.from({ length: 12 }).map(() => "q 25 -12 50 0 t 50 0").join(" ")}`}
          fill="none"
          stroke={color}
          strokeOpacity={opacity - i * 0.06}
          strokeWidth="2"
          animate={{ x: i % 2 ? [0, -100] : [-100, 0] }}
          transition={{ duration: speed + i * 1.5, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </g>
  );
}

function River() {
  return (
    <g>
      <path d="M0 170 C200 150 300 190 420 172 C560 152 680 186 800 166 L800 350 L0 350 Z" fill="#48685A" fillOpacity="0.55" />
      <Waves y0={205} rows={6} gap={24} speed={7} />
      {[60, 90, 720, 750, 770].map((x, i) => (
        <motion.path key={x} d={`M${x} 200 C${x - 4} 170 ${x + 6} 140 ${x + 2} 110`} stroke="#2F4A3F" strokeWidth="3" fill="none" style={{ originX: `${x}px`, originY: "200px" }} animate={{ rotate: [-3, 4, -3] }} transition={loop(4 + i)} />
      ))}
      <motion.g animate={{ x: [-40, 40, -40], y: [0, -4, 0], rotate: [-2, 2, -2] }} transition={loop(10)}>
        <path d="M180 236 Q230 262 280 236 L270 252 Q230 270 190 252 Z" fill="#B4925A" stroke={INK} strokeWidth="2" />
        <path d="M196 244 H264 M200 250 H260" stroke={INK} strokeOpacity="0.5" />
      </motion.g>
    </g>
  );
}

function Storm() {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <motion.ellipse key={i} cx={150 + i * 260} cy={60 + (i % 2) * 20} rx="170" ry="48" fill="#3A3F4C" fillOpacity="0.85" animate={{ x: [0, 40, 0] }} transition={loop(14 + i * 3)} />
      ))}
      <motion.path d="M520 40 L480 140 L515 140 L470 250" stroke={GOLD} strokeWidth="4" fill="none" strokeLinejoin="bevel" animate={{ opacity: [0, 0, 1, 0, 1, 0, 0] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.6, 0.62, 0.66, 0.68, 0.74, 1] }} />
      <motion.rect width="800" height="350" fill={PAPER} animate={{ opacity: [0, 0, 0.45, 0.05, 0.3, 0, 0] }} transition={{ duration: 4, repeat: Infinity, times: [0, 0.6, 0.62, 0.66, 0.68, 0.74, 1] }} />
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.line key={i} x1={r(seeded(i) * 820)} y1="-20" x2={r(seeded(i) * 820 - 14)} y2="10" stroke="#C6D0E2" strokeOpacity="0.45" strokeWidth="1.2" animate={{ y: [0, 380] }} transition={{ duration: 1.1 + seeded(i, 3), repeat: Infinity, ease: "linear", delay: seeded(i, 7) * 1.5 }} />
      ))}
      <path d="M0 300 C200 285 400 310 800 292 L800 350 L0 350 Z" fill="#141210" />
    </g>
  );
}

function Arrows() {
  return (
    <g>
      <path d="M0 280 C200 266 500 292 800 272 L800 350 L0 350 Z" fill="#7A5E3A" />
      {Array.from({ length: 7 }).map((_, i) => (
        <motion.g
          key={i}
          initial={{ x: -160, y: 0, opacity: 0 }}
          animate={{ x: [-160, 900], y: [0, -40 + seeded(i) * 30, 30], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.6 + seeded(i, 2), repeat: Infinity, delay: i * 0.7, ease: "easeIn" }}
        >
          <g transform={`translate(0 ${60 + i * 28}) rotate(${-6 + seeded(i, 5) * 8})`}>
            <line x1="0" y1="0" x2="90" y2="0" stroke={INK} strokeWidth="2.2" />
            <path d="M90 0 L78 -6 L82 0 L78 6 Z" fill={INK} />
            <path d="M0 0 L-10 -6 M4 0 L-6 -6 M0 0 L-10 6 M4 0 L-6 6" stroke="#7E2A30" strokeWidth="2" />
          </g>
        </motion.g>
      ))}
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.circle key={`d${i}`} cx={r(seeded(i, 9) * 800)} cy={r(290 + seeded(i, 4) * 40)} r="3" fill="#E9D9B0" animate={{ y: [0, -30], opacity: [0, 0.8, 0] }} transition={{ duration: 3, repeat: Infinity, delay: seeded(i, 2) * 3 }} />
      ))}
    </g>
  );
}

function Arena() {
  return (
    <g>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <path key={i} d={`M${i * 100 - 20} 350 V150 a50 50 0 0 1 100 0 V350`} fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="2" />
      ))}
      {Array.from({ length: 42 }).map((_, i) => (
        <motion.circle key={i} cx={10 + i * 19} cy={250 + (i % 3) * 14} r="7" fill={i % 4 ? "#7E2A30" : INK} fillOpacity="0.75" animate={{ y: [0, -6 - (i % 3) * 3, 0] }} transition={loop(1.2 + (i % 5) * 0.25, { delay: (i % 7) * 0.15 })} />
      ))}
      {[90, 330, 570].map((x, i) => (
        <motion.path key={x} d={`M${x} 40 h120 v90 l-60 -22 l-60 22 Z`} fill="#7E2A30" stroke={GOLD} strokeWidth="2" style={{ originX: `${x + 60}px`, originY: "40px" }} animate={{ skewX: [-3, 3, -3] }} transition={loop(4 + i)} />
      ))}
      <path d="M0 300 H800 V350 H0 Z" fill="#5A2026" />
    </g>
  );
}

function Cave() {
  return (
    <g>
      <motion.path d="M380 0 L400 120 L370 200 L410 350 L440 350 L410 200 L440 120 L420 0 Z" fill={GOLD} animate={{ opacity: [0.25, 0.75, 0.25] }} transition={loop(4)} />
      <motion.g animate={{ opacity: [0.1, 0.4, 0.1] }} transition={loop(4)}>
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={`M405 170 L${80 + i * 80} 350`} stroke={GOLD} strokeWidth="1.5" strokeOpacity="0.6" />
        ))}
      </motion.g>
      <path d="M0 0 H360 C330 120 340 250 300 350 H0 Z M800 0 H460 C490 130 470 250 520 350 H800 Z" fill="#0D0B0A" />
      <path d="M380 0 C 395 60 360 140 375 220" stroke="#3A3029" strokeWidth="2" fill="none" />
      {[0, 1].map((i) => (
        <motion.path key={i} d={`M${330 + i * 160} 330 l0 -30 M${320 + i * 160} 330 h20`} stroke={GOLD} strokeOpacity="0.7" strokeWidth="2" animate={{ opacity: [0.2, 0.9, 0.2] }} transition={loop(2 + i)} />
      ))}
      <path d="M300 300 C380 290 430 310 520 300" stroke="#C6A066" strokeWidth="3" strokeDasharray="10 6" fill="none" />
    </g>
  );
}

function Sea() {
  return (
    <g>
      <motion.circle cx="640" cy="80" r="34" fill="#F3E6C4" animate={{ opacity: [0.85, 1, 0.85] }} transition={loop(6)} />
      <Waves y0={170} rows={8} gap={22} speed={9} opacity={0.6} />
      {[0, 1, 2].map((i) => (
        <motion.path key={i} d="M0 0 q8 -8 16 0 q8 -8 16 0" stroke={INK} strokeWidth="2" fill="none" initial={{ x: -40, y: 70 + i * 25 }} animate={{ x: [-40, 840], y: [70 + i * 25, 50 + i * 25, 70 + i * 25] }} transition={{ duration: 18 + i * 4, repeat: Infinity, ease: "linear", delay: i * 3 }} />
      ))}
      <motion.g animate={{ y: [0, -8, 0], rotate: [-2, 2, -2] }} transition={loop(6)} style={{ originX: "180px", originY: "200px" }}>
        <path d="M120 200 Q180 226 240 200 L228 216 Q180 236 132 216 Z" fill="#7E2A30" stroke={GOLD} strokeWidth="2" />
        <path d="M180 200 V120 L222 190 Z" fill={PAPER} stroke={INK} strokeWidth="1.5" />
      </motion.g>
    </g>
  );
}

function Fire() {
  return (
    <g>
      {[60, 180, 300, 420, 540, 660, 780].map((x, i) => (
        <motion.path
          key={x}
          d={`M${x - 50} 350 C${x - 60} 290 ${x - 10} 260 ${x} ${200 + (i % 3) * 20} C${x + 14} 260 ${x + 60} 290 ${x + 50} 350 Z`}
          fill={i % 2 ? "#C8643A" : "#7E2A30"}
          fillOpacity="0.85"
          style={{ originX: `${x}px`, originY: "350px" }}
          animate={{ scaleY: [1, 1.12, 0.94, 1], scaleX: [1, 0.96, 1.04, 1] }}
          transition={loop(1.6 + (i % 3) * 0.4)}
        />
      ))}
      {Array.from({ length: 55 }).map((_, i) => (
        <motion.circle key={i} cx={r(seeded(i) * 800)} cy="320" r={r(1.5 + seeded(i, 2) * 3.5)} fill={GOLD} animate={{ y: [0, -300], x: [0, (seeded(i, 3) - 0.5) * 80], opacity: [0, 1, 0] }} transition={{ duration: 3 + seeded(i, 4) * 3, repeat: Infinity, delay: seeded(i, 5) * 4, ease: "easeOut" }} />
      ))}
    </g>
  );
}

function Night() {
  return (
    <g>
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.circle key={i} cx={r(seeded(i) * 800)} cy={r(seeded(i, 2) * 230)} r={r(0.8 + seeded(i, 3) * 1.6)} fill="#F3E6C4" animate={{ opacity: [0.2, 1, 0.2] }} transition={loop(2 + seeded(i, 4) * 4, { delay: seeded(i, 5) * 3 })} />
      ))}
      {[0, 1].map((i) => (
        <motion.line
          key={`shoot${i}`}
          x1="0" y1="0" x2="70" y2="22"
          stroke="#F3E6C4" strokeWidth="2" strokeLinecap="round"
          initial={{ x: 120 + i * 300, y: 20 + i * 40, opacity: 0 }}
          animate={{ x: [120 + i * 300, 420 + i * 300], y: [20 + i * 40, 110 + i * 40], opacity: [0, 1, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 3.5 + i * 2.2, delay: 1.5 + i * 2 }}
        />
      ))}
      <motion.g initial={{ y: 60, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 2.4 }}>
        <circle cx="620" cy="90" r="46" fill="#F3E6C4" />
        <circle cx="640" cy="80" r="46" fill="#172848" fillOpacity="0.0" />
        <circle cx="606" cy="80" r="7" fill="#D8CBA8" />
        <circle cx="632" cy="104" r="5" fill="#D8CBA8" />
        <motion.circle cx="620" cy="90" r="60" fill="none" stroke={GOLD} strokeOpacity="0.5" animate={{ r: [60, 70, 60], opacity: [0.6, 0.2, 0.6] }} transition={loop(5)} />
      </motion.g>
      <path d="M0 290 L90 250 L170 280 L260 230 L360 285 L470 240 L560 280 L660 245 L800 285 V350 H0 Z" fill="#0A0E18" />
    </g>
  );
}

function Web() {
  const cx = 400;
  const cy = 170;
  return (
    <g stroke={INK} strokeOpacity="0.7" fill="none">
      {Array.from({ length: 12 }).map((_, i) => {
        const ang = (i / 12) * Math.PI * 2;
        return (
          <motion.line key={i} x1={cx} y1={cy} x2={r(cx + Math.cos(ang) * 420)} y2={r(cy + Math.sin(ang) * 420)} strokeWidth="1.2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: i * 0.08 }} />
        );
      })}
      {[40, 80, 125, 175, 230].map((rad, i) => (
        <motion.circle key={rad} cx={cx} cy={cy} r={rad} strokeWidth="1.2" strokeDasharray="22 5" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 1 + i * 0.25 }} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <motion.circle key={`dew${i}`} cx={cx + [60, -110, 150, -40][i]} cy={cy + [-60, 30, 60, 110][i]} r="3.5" fill={PAPER} stroke={GOLD} animate={{ opacity: [0.4, 1, 0.4] }} transition={loop(2.5 + i)} />
      ))}
    </g>
  );
}

function Stone() {
  return (
    <g>
      <motion.rect x="0" width="800" height="350" fill="#6F685C" initial={{ y: 350 }} whileInView={{ y: 180 }} viewport={{ once: true }} transition={{ duration: 3.2, ease: "easeOut" }} />
      {[[120, 120], [300, 70], [520, 140], [680, 90]].map(([x, y], i) => (
        <motion.path key={i} d={`M${x} ${y} l18 30 l-12 22 l20 34 l-8 26`} stroke={INK} strokeWidth="1.8" fill="none" strokeOpacity="0.6" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, delay: 1 + i * 0.4 }} />
      ))}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={`col${i}`} d={`M${60 + i * 115} 350 V200 h36 V350`} fill="#B9B2A3" stroke={INK} strokeOpacity="0.4" />
      ))}
    </g>
  );
}

const scenes = { dawn: Dawn, river: River, storm: Storm, arrows: Arrows, arena: Arena, cave: Cave, sea: Sea, fire: Fire, night: Night, web: Web, stone: Stone };

export const sceneNames = Object.keys(scenes);

export const darkScenes = new Set(["storm", "cave", "fire", "night", "sea"]);

export default function SceneBackdrop({ scene = "dawn", className = "" }) {
  const Scene = scenes[scene] ?? Dawn;
  return (
    <svg viewBox="0 0 800 350" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <Sky scene={scene} />
      <Scene />
      {/* engraved hatch over everything, to keep one printed texture */}
      <rect width="800" height="350" fill="url(#ll-hatch-light)" opacity="0.25" />
    </svg>
  );
}
