"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion, useScroll, useSpring } from "motion/react";

type Point = { x: number; y: number };

interface Line {
  points: Point[];
  color: string;
  // Positions in points (can be fractional) where a horizontal line crosses
  stations: number[];
  // Vertical lines fill in as the page scrolls, horizontal ones stay faint
  fills: boolean;
  // px per second, or 0 for no train
  trainSpeed: number;
}

const TEAL = "69, 186, 181";
const CYAN = "37, 173, 197";
const GRAY = "172, 172, 172";

const CELL = 200; // target grid size in px, adjusted to fit the screen width evenly
const STEP = 10; // px between sampled points
const CORNER = 30; // px of rounding at each bend
const TRAIN_LENGTH = 5; // sampled points
const DRIFT = 0.08; // how far the grid moves up over a full page scroll, in screen heights
const BEND_RADIUS = 80;
const BEND_STRENGTH = 0.15;
const GLOW_RADIUS = 110;
const GLOW_OPACITY = 0.035;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// An even grid. Every vertical line takes the same one-cell diagonal, so spacing never changes
function buildGrid(width: number, height: number): Line[] {
  const columns = Math.max(3, Math.round(width / CELL));
  const cell = width / columns;
  const bottom = height * (1 + DRIFT) + cell;
  const rows: number[] = [];
  for (let y = cell / 2; y < bottom; y += cell * 2) rows.push(y);

  const lines: Line[] = rows.map((y) => ({
    points: samplePath([{ x: -cell, y }, { x: width + cell, y }]),
    color: GRAY,
    stations: [],
    fills: false,
    trainSpeed: 0,
  }));

  for (let column = -1; column < columns; column++) {
    const x = (column + 0.5) * cell;
    const points = samplePath([
      { x, y: -cell },
      { x, y: cell },
      { x: x + cell, y: cell * 2 },
      { x: x + cell, y: bottom },
    ]);
    lines.push({
      points,
      color: column % 2 === 0 ? TEAL : CYAN,
      stations: rows.map((y) => indexAtY(points, y)).filter((i) => i >= 0),
      fills: true,
      trainSpeed: column % 3 === 0 ? 40 : 0,
    });
  }
  return lines;
}

// Rounds the corners of a path and turns it into evenly spaced points
function samplePath(corners: Point[]): Point[] {
  // Round each corner with a quadratic curve
  const rough: Point[] = [corners[0]];
  for (let i = 1; i < corners.length - 1; i++) {
    const [prev, corner, next] = [corners[i - 1], corners[i], corners[i + 1]];
    const before = Math.hypot(corner.x - prev.x, corner.y - prev.y) || 1;
    const after = Math.hypot(next.x - corner.x, next.y - corner.y) || 1;
    const radius = Math.min(CORNER, before / 2, after / 2);
    const from = { x: lerp(corner.x, prev.x, radius / before), y: lerp(corner.y, prev.y, radius / before) };
    const to = { x: lerp(corner.x, next.x, radius / after), y: lerp(corner.y, next.y, radius / after) };
    for (let s = 0; s <= 8; s++) {
      const t = s / 8;
      rough.push({
        x: lerp(lerp(from.x, corner.x, t), lerp(corner.x, to.x, t), t),
        y: lerp(lerp(from.y, corner.y, t), lerp(corner.y, to.y, t), t),
      });
    }
  }
  rough.push(corners[corners.length - 1]);

  // Resample so that distance along the line is just an array index
  const points: Point[] = [];
  let carry = 0;
  for (let i = 1; i < rough.length; i++) {
    const [a, b] = [rough[i - 1], rough[i]];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    let distance = carry;
    for (; distance < length; distance += STEP) {
      points.push({ x: lerp(a.x, b.x, distance / length), y: lerp(a.y, b.y, distance / length) });
    }
    carry = distance - length;
  }
  return points;
}

// Fractional indexes keep trains and the scroll fill moving smoothly between points
function pointAt(points: Point[], index: number): Point {
  const a = points[Math.floor(index)];
  const b = points[Math.ceil(index)];
  return { x: lerp(a.x, b.x, index % 1), y: lerp(a.y, b.y, index % 1) };
}

// Where a downward path crosses a given height, or -1 if it never does
function indexAtY(points: Point[], y: number) {
  const after = points.findIndex((point) => point.y >= y);
  if (after < 1) return after;
  const before = points[after - 1];
  return after - 1 + (y - before.y) / (points[after].y - before.y);
}

function strokeRange(ctx: CanvasRenderingContext2D, points: Point[], from: number, to: number) {
  const start = Math.max(0, from);
  const end = Math.min(points.length - 1, to);
  if (end <= start) return;

  const first = pointAt(points, start);
  const last = pointAt(points, end);
  ctx.beginPath();
  ctx.moveTo(first.x, first.y);
  for (let i = Math.floor(start) + 1; i < end; i++) ctx.lineTo(points[i].x, points[i].y);
  ctx.lineTo(last.x, last.y);
  ctx.stroke();
}

/** A subway-map grid that gives slightly around the mouse and fills in as the page scrolls. */
export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollY, scrollYProgress } = useScroll();
  const scroll = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const mouseX = useSpring(0, { stiffness: 140, damping: 20 });
  const mouseY = useSpring(0, { stiffness: 140, damping: 20 });
  const mouseStrength = useSpring(0, { stiffness: 80, damping: 20 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    let lines: Line[] = [];
    let frameId = 0;

    const draw = (seconds: number) => {
      const progress = reducedMotion ? 0 : scroll.get();
      const strength = reducedMotion ? 0 : mouseStrength.get();
      const mx = mouseX.get();
      const my = mouseY.get();

      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (strength > 0.01) {
        const glow = ctx.createRadialGradient(mx, my, 0, mx, my, GLOW_RADIUS);
        glow.addColorStop(0, `rgba(${CYAN}, ${GLOW_OPACITY * strength})`);
        glow.addColorStop(1, `rgba(${CYAN}, 0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(mx - GLOW_RADIUS, my - GLOW_RADIUS, GLOW_RADIUS * 2, GLOW_RADIUS * 2);
      }

      // Step back once the intro has scrolled away so the project text stays easy to read
      const intro = Math.min(scrollY.get() / height, 1);
      ctx.globalAlpha = reducedMotion ? 0.6 : lerp(1, 0.4, intro);

      const offsetY = -progress * DRIFT * height;
      lines.forEach((line, index) => {
        const points = line.points.map((point) => {
          const y = point.y + offsetY;
          const dx = point.x - mx;
          const dy = y - my;
          const push =
            strength * BEND_STRENGTH * Math.exp(-(dx * dx + dy * dy) / (2 * BEND_RADIUS * BEND_RADIUS));
          return { x: point.x + dx * push, y: y + dy * push };
        });
        const filled = lerp(0.3, 1, progress) * (points.length - 1);

        ctx.lineWidth = 2;
        ctx.strokeStyle = `rgba(${line.color}, 0.1)`;
        strokeRange(ctx, points, 0, points.length - 1);
        if (!line.fills) return;
        ctx.strokeStyle = `rgba(${line.color}, 0.22)`;
        strokeRange(ctx, points, 0, filled);

        ctx.lineWidth = 1.5;
        ctx.fillStyle = "#030304";
        for (const station of line.stations) {
          const { x, y } = pointAt(points, station);
          ctx.strokeStyle = `rgba(${line.color}, ${station <= filled ? 0.55 : 0.22})`;
          ctx.beginPath();
          ctx.arc(x, y, 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        if (!reducedMotion && line.trainSpeed) {
          const head = ((seconds * line.trainSpeed) / STEP + index * 37) % (points.length + TRAIN_LENGTH);
          ctx.lineWidth = 3;
          ctx.strokeStyle = `rgba(${line.color}, 0.7)`;
          strokeRange(ctx, points, head - TRAIN_LENGTH, head);
        }
      });
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      lines = buildGrid(width, height);
      draw(performance.now() / 1000);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (reducedMotion) return () => observer.disconnect();

    // The browser already stops these frames while the tab is hidden
    const tick = (time: number) => {
      draw(time / 1000);
      frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);

    let inside = false;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (inside) {
        mouseX.set(event.clientX);
        mouseY.set(event.clientY);
      } else {
        // Appear under the cursor instead of sliding in from the last position
        mouseX.jump(event.clientX);
        mouseY.jump(event.clientY);
        mouseStrength.set(1);
        inside = true;
      }
    };
    const onPointerLeave = () => {
      inside = false;
      mouseStrength.set(0);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reducedMotion, scroll, scrollY, mouseX, mouseY, mouseStrength]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full"
    />
  );
}
