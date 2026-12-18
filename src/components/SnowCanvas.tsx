import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  hue: number;
  tw: number;
}

// Low-CPU ambient snow/bokeh canvas. Particles are capped, the frame is
// throttled, and it renders nothing when the user prefers reduced motion.
export default function SnowCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (reduced) {
      // Single static frame: soft bokeh dots, no animation.
      const w = (canvas.width = canvas.offsetWidth);
      const h = (canvas.height = canvas.offsetHeight);
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 24; i++) {
        const x = Math.random() * w;
        const y = Math.random() * h;
        const r = 2 + Math.random() * 3;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(210, 40%, 90%, 0.06)`;
        ctx.fill();
      }
      return;
    }

    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);
    const COUNT = 70;
    const BOKEH = 10;
    const flakes: Flake[] = [];
    const bokeh: Flake[] = [];

    for (let i = 0; i < COUNT; i++) {
      flakes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.8,
        vy: 0.15 + Math.random() * 0.5,
        vx: (Math.random() - 0.5) * 0.15,
        hue: 200 + Math.random() * 30,
        tw: Math.random() * Math.PI * 2,
      });
    }
    for (let i = 0; i < BOKEH; i++) {
      bokeh.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 30 + Math.random() * 70,
        vy: 0.02 + Math.random() * 0.04,
        vx: (Math.random() - 0.5) * 0.05,
        hue: 210 + Math.random() * 40,
        tw: Math.random() * Math.PI * 2,
      });
    }

    let raf = 0;
    let last = 0;

    const draw = (t: number) => {
      raf = requestAnimationFrame(draw);
      if (t - last < 33) return; // ~30fps
      last = t;
      ctx.clearRect(0, 0, w, h);

      for (const b of bokeh) {
        b.x += b.vx;
        b.y -= b.vy;
        if (b.y < -b.r) b.y = h + b.r;
        if (b.x < -b.r) b.x = w + b.r;
        if (b.x > w + b.r) b.x = -b.r;
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, `hsla(${b.hue}, 50%, 80%, 0.045)`);
        g.addColorStop(1, `hsla(${b.hue}, 50%, 80%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const f of flakes) {
        f.x += f.vx + Math.sin(f.tw) * 0.12;
        f.y += f.vy;
        f.tw += 0.01;
        if (f.y > h + 2) {
          f.y = -2;
          f.x = Math.random() * w;
        }
        if (f.x < -2) f.x = w + 2;
        if (f.x > w + 2) f.x = -2;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${f.hue}, 60%, 92%, 0.5)`;
        ctx.fill();
      }
    };

    raf = requestAnimationFrame(draw);

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="absolute inset-0 h-full w-full pointer-events-none"
      aria-hidden
    />
  );
}
