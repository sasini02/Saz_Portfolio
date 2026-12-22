"use client";

import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ */
/*  Scene layout (all values in cells; one cell = one art pixel)       */
/* ------------------------------------------------------------------ */

const MAX_CELL = 8; // CSS px. Lower it to make the whole scene smaller.

const CAT_X = 9;
const CAT_Y = 8;
const LAP_X = 17;
const LAP_Y = 19;
const DESK_Y = 28;
const CUP_X = 36;
const CUP_Y = 23;

const CENTER_X = 26; // (CAT_X + CUP_X + mug width) / 2
const CENTER_Y = 19; // (CAT_Y + DESK_Y + 2) / 2
const HALF_W = 26;
const HALF_H = 19;

const COLORS: Record<string, string> = {
  b: "#b8a4ff",
  s: "#8f7ae6",
  e: "#2a2152",
  m: "#2a2152",
  h: "#ffffff",
  p: "#ffb38a",
  i: "#ffb38a",
  L: "#e6e0fa",
  o: "#9b94bb",
  k: "#ffb38a",
  M: "#ffb38a",
  H: "#ffb38a",
  R: "#ffd3bd",
};
const BASE = "#6f6896";
const STEAM = "#ffffff";
const HEART_COLOR = "#ff8fb1";
const SPARK_COLORS = ["#b8a4ff", "#ffb38a"];

/* ------------------------------------------------------------------ */
/*  Sprites                                                           */
/* ------------------------------------------------------------------ */

const CAT = [
  "............b.......b.....",
  "...........bib.....bib....",
  "..........bbiib...biibb...",
  "..........bbbbbbbbbbbbb...",
  ".........bbbbbbbbbbbbbbb..",
  ".........bbbbbbbbbbbbbbb..",
  ".........bbbbbbbbbbbbbbb..",
  ".........bbbbbbbbbbbbbbb..",
  ".........bbpbbmbmbmbbpbb..",
  ".........bbbbbbmbmbbbbbbb.",
  "..........bbbbbbbbbbbbbbb.",
  "........bbbbbbbbbbbbbbbbbb",
  "........bbbbbbbbbbbbbbbbbb",
  "........bbbbbbbbbbbbbbbbbb",
  ".......bbbbbbbbbbbbbbbbbbb",
  "..bbbbbbbbbbbbbbbbbbbbbbbs",
  "...bbbbbbbbbbbbbbbbbbbbbss",
  ".....ssbbbbbbbbbbbbbbbbss.",
  "........sssssssssssssss...",
];
const CAT_W = 26;
const CAT_H = CAT.length;
const HEAD_ROWS = 10;

const TAIL = [
  ["..bb....", ".bbb....", ".bb.....", ".bb.....", ".bbb...."],
  [".bb.....", "bbb.....", "bb......", ".bb.....", ".bbb...."],
];
const TAIL_ROW = 10;

const EYES = [12, 19]; // cat columns
const EYE_ROW = 6;

const LID = [
  ".ooooooooooooooo.",
  "oLLLLLLLLLLLLLLLo",
  "oLLLLLLLLLLLLLLLo",
  "oLLLLLLkLkLLLLLLo",
  "oLLLLLLkkkLLLLLLo",
  "oLLLLLLLkLLLLLLLo",
  "oLLLLLLLLLLLLLLLo",
  "oLLLLLLLLLLLLLLLo",
  ".ooooooooooooooo.",
];

const MUG = ["RRRRR..", "MMMMMHH", "MMMMM.H", "MMMMMHH", "MMMMM.."];
const MUG_W = 7;

const HEART = [".b.b.", "bbbbb", "bbbbb", ".bbb.", "..b.."];

type SparkKind = "star" | "plus" | "ring" | "dot";
const SPARKLES: [number, number, SparkKind][] = [
  [5, 5, "star"],
  [35, 4, "plus"],
  [39, 12, "ring"],
  [2, 19, "plus"],
  [40, 9, "star"],
  [6, 28, "ring"],
  [22, 2, "dot"],
  [42, 16, "dot"],
  [13, 30, "dot"],
  [1, 11, "dot"],
  [31, 30, "plus"],
  [47, 13, "plus"],
  [50, 24, "dot"],
  [46, 30, "ring"],
];

/* ------------------------------------------------------------------ */

type Heart = { x: number; born: number; sway: number };

export default function PixelCat() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let still = motionQuery.matches;

    // Geometry, in device pixels.
    let cell = 1;
    let ox = 0;
    let oy = 0;
    let dpr = 1;

    // Interaction state.
    let mouse: { x: number; y: number } | null = null; // in cells
    let hovering = false;
    let hopStart = -Infinity;
    let nextBlink = 2500;
    let blinkUntil = 0;
    let lastHeart = 0;
    let hearts: Heart[] = [];

    let raf = 0;
    let visible = true;
    const start = performance.now();

    /* ---------- drawing helpers ---------- */

    const px = (x: number, y: number, color: string, alpha = 1) => {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.fillRect(ox + Math.round(x) * cell, oy + Math.round(y) * cell, cell, cell);
    };

    const sprite = (rows: string[], x: number, y: number, map: (ch: string) => string | undefined, fromRow = 0, toRow = rows.length) => {
      for (let r = fromRow; r < toRow; r++) {
        const row = rows[r];
        for (let c = 0; c < row.length; c++) {
          const ch = row[c];
          if (ch === ".") continue;
          const color = map(ch);
          if (color) px(x + c, y + r, color);
        }
      }
    };

    const byKey = (ch: string) => COLORS[ch];

    /* ---------- layout ---------- */

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      const fit = Math.min(canvas.width / (2 * HALF_W), canvas.height / (2 * HALF_H), MAX_CELL * dpr);
      cell = Math.max(1, Math.floor(fit));
      ox = Math.round(canvas.width / 2 - CENTER_X * cell);
      oy = Math.round(canvas.height / 2 - CENTER_Y * cell);
      ctx.imageSmoothingEnabled = false;
      if (still) draw(0);
    };

    /* ---------- one frame ---------- */

    const draw = (t: number) => {
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Hop: rises up to 4 cells along a sine curve over 450ms.
      const hopP = (t - hopStart) / 450;
      const hop = !still && hopP >= 0 && hopP < 1 ? -Math.round(Math.sin(Math.PI * hopP) * 4) : 0;
      const catY = CAT_Y + hop;

      // 1. Sparkles
      SPARKLES.forEach(([x, y, kind], i) => {
        const phase = i * 1.37;
        const b = still ? 1 : 0.5 + 0.5 * Math.sin(t * 0.0022 + phase * 2);
        if (b < 0.18) return;
        const a = still ? 1 : 0.35 + 0.65 * ((b - 0.18) / 0.82);
        const color = SPARK_COLORS[i % 2];
        if (kind === "dot") {
          px(x, y, color, a);
        } else if (kind === "ring") {
          px(x - 1, y, color, a);
          px(x + 1, y, color, a);
          px(x, y - 1, color, a);
          px(x, y + 1, color, a);
        } else {
          const arm = kind === "star" && b > 0.8 ? 2 : 1;
          px(x, y, color, a);
          for (let d = 1; d <= arm; d++) {
            px(x - d, y, color, a);
            px(x + d, y, color, a);
            px(x, y - d, color, a);
            px(x, y + d, color, a);
          }
        }
      });

      // 2. Desk shadow
      for (let x = LAP_X - 4; x <= CUP_X + 8; x++) px(x, DESK_Y + 1, COLORS.s, 0.25);
      ctx.globalAlpha = 1;

      // 3. Cat body, with breathing (head drops 1 cell)
      const breathe = !still && Math.sin(t * 0.004) > 0.4 ? 1 : 0;
      sprite(CAT, CAT_X, catY, byKey, HEAD_ROWS, CAT_H);
      sprite(CAT, CAT_X, catY + breathe, byKey, 0, HEAD_ROWS);

      // 4. Tail
      const pose = still ? 0 : Math.abs(Math.floor(t / 420)) % 2;
      sprite(TAIL[pose], CAT_X, catY + TAIL_ROW, byKey);

      // 5. Eyes
      const eyeY = catY + EYE_ROW + breathe;
      const blinking = !still && t < blinkUntil;
      EYES.forEach((col) => {
        const ex = CAT_X + col;
        if (hovering && !still) {
          // Happy ^ ^ eyes
          px(ex - 1, eyeY + 1, COLORS.e);
          px(ex, eyeY, COLORS.e);
          px(ex + 1, eyeY, COLORS.e);
          px(ex + 2, eyeY + 1, COLORS.e);
        } else if (blinking) {
          px(ex, eyeY + 1, COLORS.e);
          px(ex + 1, eyeY + 1, COLORS.e);
        } else {
          px(ex, eyeY, COLORS.e);
          px(ex + 1, eyeY, COLORS.e);
          px(ex, eyeY + 1, COLORS.e);
          px(ex + 1, eyeY + 1, COLORS.e);
          // Shine faces the cursor.
          const faceX = CAT_X + 16.5;
          const faceY = catY + EYE_ROW + 1;
          const right = mouse ? mouse.x >= faceX : true;
          const below = mouse ? mouse.y > faceY + 2 : false;
          px(ex + (right ? 1 : 0), eyeY + (below ? 1 : 0), COLORS.h);
        }
      });

      // 6. Laptop: base / desk line, then the lid
      for (let x = LAP_X - 3; x < LAP_X - 3 + 23; x++) px(x, DESK_Y, BASE);
      sprite(LID, LAP_X, LAP_Y, byKey);

      // 7. Paws on the laptop (typing in bursts)
      const typing = !still && !hovering && t % 3200 < 2000;
      const tapping = Math.floor(t / 150) % 2;
      [LAP_X + 3, LAP_X + 11].forEach((x, i) => {
        const lift = typing && tapping === i ? 1 : 0;
        const y = LAP_Y - 1 + hop - lift;
        for (let dx = 0; dx < 3; dx++) {
          px(x + dx, y, COLORS.b);
          px(x + dx, y + 1, dx === 1 ? COLORS.s : COLORS.b);
        }
      });

      // 8. Paw on the mug
      px(CUP_X - 1, CUP_Y + 1 + hop, COLORS.b);
      px(CUP_X, CUP_Y + 1 + hop, COLORS.b);
      px(CUP_X - 1, CUP_Y + 2 + hop, COLORS.b);
      px(CUP_X, CUP_Y + 2 + hop, COLORS.s);

      // 9. Mug
      sprite(MUG, CUP_X, CUP_Y, byKey);

      // 10. Steam: two wisps of 3 pixels, rising ~4 cells and fading
      if (!still) {
        [CUP_X + 1, CUP_X + 3].forEach((wx, w) => {
          const p = ((t / 1700 + w * 0.5) % 1 + 1) % 1;
          const fade = Math.sin(Math.PI * p) * 0.9;
          for (let k = 0; k < 3; k++) {
            const rise = p * 4 + k;
            const sway = Math.round(Math.sin(rise * 1.4 + w * 2));
            px(wx + sway, CUP_Y - 1 - rise, STEAM, Math.max(0, fade * (1 - k * 0.25)));
          }
        });
      }

      // 11. Hearts
      if (!still) {
        hearts = hearts.filter((h) => t - h.born < 1600);
        hearts.forEach((h) => {
          const p = (t - h.born) / 1600;
          const x = h.x + Math.round(Math.sin(p * Math.PI * 2 + h.sway));
          const y = CAT_Y - 6 - p * 7;
          const a = p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85;
          for (let r = 0; r < HEART.length; r++) {
            for (let c = 0; c < HEART[r].length; c++) {
              if (HEART[r][c] !== ".") px(x + c, y + r, HEART_COLOR, Math.max(0, a));
            }
          }
        });
      }

      ctx.globalAlpha = 1;
    };

    /* ---------- loop ---------- */

    const frame = (now: number) => {
      // rAF timestamps can be slightly earlier than `start` on the first frame.
      const t = Math.max(0, now - start);
      if (t >= nextBlink) {
        blinkUntil = t + 150;
        nextBlink = t + 2600 + Math.random() * 2600;
      }
      if (hovering && t - lastHeart > 520) {
        lastHeart = t;
        hearts.push({ x: CAT_X + 11 + Math.round(Math.random() * 4 - 2), born: t, sway: Math.random() * Math.PI * 2 });
      }
      draw(t);
      raf = requestAnimationFrame(frame);
    };

    const startLoop = () => {
      cancelAnimationFrame(raf);
      if (still) {
        draw(0);
      } else if (visible) {
        raf = requestAnimationFrame(frame);
      }
    };

    /* ---------- input ---------- */

    const toCells = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) * dpr - ox) / cell,
        y: ((e.clientY - rect.top) * dpr - oy) / cell,
      };
    };

    const overCat = (p: { x: number; y: number }) =>
      p.x >= CAT_X && p.x < CAT_X + CAT_W && p.y >= CAT_Y - 3 && p.y < CAT_Y + CAT_H;

    const onWindowMove = (e: PointerEvent) => {
      mouse = toCells(e);
    };

    const onCanvasMove = (e: PointerEvent) => {
      const p = toCells(e);
      const over = overCat(p);
      if (over !== hovering) {
        hovering = over;
        if (over) lastHeart = performance.now() - start - 520;
        canvas.style.cursor = over ? "pointer" : "default";
      }
    };

    const onLeave = () => {
      hovering = false;
      canvas.style.cursor = "default";
    };

    const onClick = (e: PointerEvent) => {
      if (!overCat(toCells(e)) || still) return;
      hopStart = performance.now() - start;
    };

    const onMotionChange = () => {
      still = motionQuery.matches;
      startLoop();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startLoop();
      else cancelAnimationFrame(raf);
    });
    io.observe(wrap);

    window.addEventListener("pointermove", onWindowMove, { passive: true });
    canvas.addEventListener("pointermove", onCanvasMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onClick);
    motionQuery.addEventListener("change", onMotionChange);

    resize();
    startLoop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onWindowMove);
      canvas.removeEventListener("pointermove", onCanvasMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onClick);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div ref={wrapRef} className="cat-wrap">
      <canvas
        ref={canvasRef}
        className="cat-canvas"
        role="img"
        aria-label="A lavender pixel-art cat typing on a laptop next to a cup of coffee"
      />
    </div>
  );
}
