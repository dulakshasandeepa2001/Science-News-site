import { useEffect, useRef } from 'react';

const PALETTES = {
  aurora: [
    'rgba(244, 63, 94, 0.55)',   // rose
    'rgba(56, 189, 248, 0.55)',  // sky
    'rgba(16, 185, 129, 0.55)',  // emerald
    'rgba(168, 85, 247, 0.55)',  // purple
    'rgba(236, 72, 153, 0.5)',   // pink
  ],
  prism: [
    'rgba(99, 102, 241, 0.55)',  // indigo
    'rgba(14, 165, 233, 0.55)',  // cyan
    'rgba(245, 158, 11, 0.5)',   // amber
    'rgba(244, 63, 94, 0.55)',   // rose
    'rgba(20, 184, 166, 0.55)',  // teal
  ],
  neon: [
    'rgba(34, 211, 238, 0.65)',  // neon cyan
    'rgba(232, 121, 249, 0.65)', // neon fuchsia
    'rgba(52, 211, 153, 0.65)',  // neon emerald
    'rgba(251, 113, 133, 0.65)', // neon rose
  ],
};

export default function ArtisticBubbleCanvas({ enabled = true, mood = 'aurora' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const palette = PALETTES[mood] || PALETTES.aurora;
    const bubbles = [];
    const ripples = [];
    const MAX_BUBBLES = 95;

    let lastMouseX = -999;
    let lastMouseY = -999;
    let lastSpawnTime = 0;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawnBubble = (x, y, burst = false) => {
      if (bubbles.length >= MAX_BUBBLES) {
        bubbles.shift();
      }
      const angle = Math.random() * Math.PI * 2;
      const speed = burst ? 1.8 + Math.random() * 4.5 : 0.4 + Math.random() * 1.9;
      const radius = burst ? 6 + Math.random() * 18 : 5 + Math.random() * 14;
      const color = palette[Math.floor(Math.random() * palette.length)];

      bubbles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (burst ? 0.6 : 0.85),
        radius,
        alpha: 0.92,
        decay: burst ? 0.011 + Math.random() * 0.008 : 0.012 + Math.random() * 0.009,
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.05 + Math.random() * 0.06,
        color,
      });
    };

    const handlePointerMove = (e) => {
      const now = performance.now();
      const dx = e.clientX - lastMouseX;
      const dy = e.clientY - lastMouseY;
      const dist = Math.hypot(dx, dy);

      // Spawn 1-2 glossy glass bubbles when cursor moves enough
      if (dist > 14 && now - lastSpawnTime > 26) {
        spawnBubble(e.clientX, e.clientY, false);
        if (dist > 45) {
          spawnBubble(
            e.clientX + (Math.random() - 0.5) * 16,
            e.clientY + (Math.random() - 0.5) * 16,
            false
          );
        }
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
        lastSpawnTime = now;
      }
    };

    const handlePointerDown = (e) => {
      // Shockwave glass ripple + joyful bubble burst on click/tap
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 6,
        maxRadius: 115,
        alpha: 0.55,
        color: palette[Math.floor(Math.random() * palette.length)],
      });

      const count = 12;
      for (let i = 0; i < count; i++) {
        spawnBubble(e.clientX, e.clientY, true);
      }
    };

    const drawGlassBubble = (b) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, b.alpha);

      // Soft translucent gradient fill
      const grad = ctx.createRadialGradient(
        b.x - b.radius * 0.32,
        b.y - b.radius * 0.32,
        b.radius * 0.1,
        b.x,
        b.y,
        b.radius
      );
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
      grad.addColorStop(0.45, b.color.replace(/[\d.]+\)$/, '0.18)'));
      grad.addColorStop(1, b.color);

      ctx.beginPath();
      ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // Iridescent glass rim
      ctx.lineWidth = 1.25;
      ctx.strokeStyle = b.color;
      ctx.stroke();

      // Specular crescent reflection dot (soap-bubble / glass-bead look)
      ctx.beginPath();
      ctx.arc(
        b.x - b.radius * 0.34,
        b.y - b.radius * 0.34,
        Math.max(1.4, b.radius * 0.22),
        0,
        Math.PI * 2
      );
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.fill();

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Update & draw ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 3.8;
        r.alpha *= 0.94;

        ctx.save();
        ctx.globalAlpha = Math.max(0, r.alpha);
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = r.color;
        ctx.stroke();
        ctx.restore();

        if (r.alpha < 0.02 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
        }
      }

      // Draw subtle light threads between very close bubbles
      for (let i = 0; i < bubbles.length; i++) {
        const a = bubbles[i];
        for (let j = i + 1; j < bubbles.length; j++) {
          const b = bubbles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 68) {
            ctx.save();
            ctx.globalAlpha = Math.min(a.alpha, b.alpha) * (1 - d / 68) * 0.22;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = a.color;
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      // Update & draw glass bubbles
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.wobblePhase += b.wobbleSpeed;
        b.x += b.vx + Math.sin(b.wobblePhase) * 0.45;
        b.y += b.vy;
        b.vx *= 0.985;
        b.vy = b.vy * 0.985 - 0.018; // gentle upward buoyancy
        b.radius += 0.04;
        b.alpha -= b.decay;

        if (b.alpha <= 0.02) {
          bubbles.splice(i, 1);
        } else {
          drawGlassBubble(b);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [enabled, mood]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
