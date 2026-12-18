import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

export type Figure = 'globe' | 'phone' | 'bag' | 'layers' | 'knot';
type Point = [number, number, number];
const TAU = Math.PI * 2;
const ROWS = 26;
const COLS = 68;
const bevel = (t: number) => Math.sign(t) * Math.abs(t) ** 0.32;

// Sample each surface on the same grid so a point keeps its identity through a morph.
function surface(figure: Figure, i: number): Point {
  const row = Math.floor(i / COLS);
  const u = (i % COLS) / COLS;
  const v = row / (ROWS - 1);
  const t = TAU * u;
  const cos = Math.cos(t);
  const sin = Math.sin(t);
  switch (figure) {
    case 'globe': {
      if (row >= ROWS - 2) return [cos * 1.48, sin * 0.16 - cos * 0.46, sin * 1.42];
      const latitude = ((row + 0.5) / (ROWS - 2) - 0.5) * Math.PI;
      return [cos * Math.cos(latitude), Math.sin(latitude), sin * Math.cos(latitude)];
    }
    case 'phone': {
      if (row === ROWS - 1) return [cos * 0.13, sin * 0.025 - 0.94, 0.13];
      const d = row > 17 ? (row - 18) / 6 : 1;
      return [0.57 * bevel(cos) * d, 1.1 * bevel(sin) * d, row > 17 ? 0.12 : (v - 0.34) * 0.35];
    }
    case 'bag': {
      if (row >= 20) {
        const radius = 0.36 + (row % 3) * 0.04;
        return [
          radius * Math.cos(t / 2),
          -0.51 - 1.33 * radius * Math.sin(t / 2),
          row < 23 ? 0.23 : -0.23,
        ];
      }
      return [(0.77 + v * 0.26) * bevel(cos), v * 2 - 0.52, (0.28 + v * 0.09) * bevel(sin)];
    }
    case 'layers': {
      const z = bevel(sin) * 0.74;
      return [
        bevel(cos) * 1.01,
        Math.floor(row / 9) * 0.58 + (row % 9) * 0.022 - 0.69 + z * 0.5,
        z,
      ];
    }
    case 'knot': {
      const radius = 0.71 + 0.27 * Math.cos(3 * t) + 0.19 * Math.cos(v * TAU);
      return [
        radius * Math.cos(2 * t),
        radius * Math.sin(2 * t),
        0.42 * Math.sin(3 * t) + 0.19 * Math.sin(v * TAU),
      ];
    }
  }
}

export default function ServiceField({ figure }: { figure: Figure }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const points = useRef<Point[]>([]);
  const cursor = useRef({ x: 0, y: 0 });
  const visible = useInView(canvas);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx || !visible) return;

    const goals = Array.from({ length: ROWS * COLS }, (_, i) => surface(figure, i));
    const start = points.current.length ? points.current : goals;
    const current = goals.map((p): Point => [...p]);
    points.current = current;
    const entered = performance.now();
    let turn = 0;
    let pitch = 0;
    let frame = 0;

    const paint = (now: number) => {
      const t = reduced ? 0 : now * 0.00055;
      const blend = reduced ? 1 : 1 - (1 - Math.min(1, (now - entered) / 830)) ** 4;
      const angle = (figure === 'globe' ? 0 : -0.33) + Math.sin(t) * 0.27;
      turn += (cursor.current.x * 0.57 - turn) * 0.08;
      pitch += (cursor.current.y * 0.38 - pitch) * 0.08;
      const yaw = reduced ? 0 : angle + turn;
      const tilt = reduced ? 0.2 : 0.17 + pitch + Math.cos(t * 0.77) * 0.09;
      const scale = el.height * 0.39;
      const dot = Math.max(1, el.height / 355);
      const sin = Math.sin(yaw),
        cos = Math.cos(yaw);
      const sx = Math.sin(tilt),
        cx = Math.cos(tilt);
      ctx.clearRect(0, 0, el.width, el.height);
      goals.forEach((target, i) => {
        const p = current[i];
        for (let k = 0; k < 3; k++) p[k] = start[i][k] + (target[k] - start[i][k]) * blend;
        const depth = p[2] * cos - p[0] * sin;
        const x = p[0] * cos + p[2] * sin;
        const y = p[1] * cx - depth * sx;
        const z = p[1] * sx + depth * cx;
        const perspective = scale / (1 - 0.13 * z);
        const highlight = i >= (ROWS - 2) * COLS || i % 91 === 5;
        const size = dot * (highlight ? 1.12 : 0.85) * (1 + z * 0.33);
        ctx.fillStyle = highlight ? '#ff924f' : '#9cdcff';
        ctx.globalAlpha = Math.min(1, Math.max(0.15, 0.56 + z * 0.37));
        ctx.beginPath();
        ctx.arc(el.width / 2 + x * perspective, el.height / 2 + y * perspective, size, 0, TAU);
        ctx.fill();
      });
      if (!reduced) frame = requestAnimationFrame(paint);
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio);
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      cancelAnimationFrame(frame);
      paint(performance.now());
    });
    resize.observe(el);
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [visible, figure, reduced]);

  return (
    <canvas
      className="service-field"
      ref={canvas}
      aria-hidden="true"
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        cursor.current = {
          x: ((event.clientX - box.left) / box.width - 0.5) * 2,
          y: ((event.clientY - box.top) / box.height - 0.5) * 2,
        };
      }}
      onPointerLeave={() => {
        cursor.current = { x: 0, y: 0 };
      }}
    />
  );
}
