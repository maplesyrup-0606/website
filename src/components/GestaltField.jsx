import { useEffect, useRef } from 'react';
import styles from './GestaltField.module.css';

const SPACING = 22;
const RADIUS = 110;
const PULL = 0.32;

function hexToRgb(hex) {
  const h = hex.trim().replace('#', '');
  const n = parseInt(h.length === 3 ? h.replace(/./g, '$&$&') : h.slice(0, 6), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function readColors(el) {
  const cs = getComputedStyle(el);
  return { base: hexToRgb(cs.getPropertyValue('--ink-muted')), hl: hexToRgb(cs.getPropertyValue('--hl')) };
}

// Gestalt "proximity": dots near the pointer draw together and read as a group.
// With no pointer, a slow wandering focus keeps the figure alive.
export default function GestaltField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let dots = [];
    let width = 0;
    let height = 0;
    let colors = readColors(canvas);
    let pointer = null;
    let frame = 0;
    let raf = 0;
    let visible = true;

    const layout = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.floor(width / SPACING);
      const rows = Math.floor(height / SPACING);
      const ox = (width - (cols - 1) * SPACING) / 2;
      const oy = (height - (rows - 1) * SPACING) / 2;
      dots = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = ox + c * SPACING;
          const y = oy + r * SPACING;
          dots.push({ hx: x, hy: y, x, y, t: 0 });
        }
      }
    };

    const focus = (time) => {
      if (pointer) return pointer;
      if (reduced) return { x: width * 0.68, y: height * 0.5 };
      const s = time / 1000;
      return {
        x: width * (0.5 + 0.38 * Math.sin(s * 0.31)),
        y: height * (0.5 + 0.32 * Math.sin(s * 0.53 + 1.2)),
      };
    };

    const draw = (time) => {
      if (++frame % 30 === 0) colors = readColors(canvas);
      const f = focus(time);
      const ease = reduced ? 1 : 0.12;
      ctx.clearRect(0, 0, width, height);

      for (const d of dots) {
        const dx = f.x - d.hx;
        const dy = f.y - d.hy;
        const dist = Math.hypot(dx, dy);
        const k = dist < RADIUS ? 1 - dist / RADIUS : 0;
        const w = k * k * (3 - 2 * k);
        d.x += (d.hx + dx * PULL * w - d.x) * ease;
        d.y += (d.hy + dy * PULL * w - d.y) * ease;
        d.t += (w - d.t) * ease;

        const [r, g, b] = colors.base.map((v, i) => Math.round(v + (colors.hl[i] - v) * d.t));
        ctx.fillStyle = `rgba(${r},${g},${b},${0.35 + 0.65 * d.t})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.6 + 1.6 * d.t, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduced && visible) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      if (reduced) start();
    };
    const onLeave = () => {
      pointer = null;
      if (reduced) start();
    };

    const resize = new ResizeObserver(() => {
      layout();
      start();
    });
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });

    resize.observe(canvas);
    seen.observe(canvas);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      seen.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <figure className={styles.figure}>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <figcaption className={styles.caption}>
        <span className={styles.figLabel}>Fig. 1</span> Proximity: things close together read as a group.
        <span className={styles.hint}> Move your cursor through it.</span>
      </figcaption>
    </figure>
  );
}
