import { useEffect, useRef } from 'react';

interface CelebrationCanvasProps {
  active: boolean;
  burstKey: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  kind: 'spark' | 'confetti';
  rotation: number;
  rotationSpeed: number;
}

const COLORS = ['#DC2626', '#F59E0B', '#06B6D4', '#FFFFFF', '#FB7185', '#FBBF24'];

export function CelebrationCanvas({ active, burstKey }: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnFireworkBurst = (originX: number, originY: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 2.5 + Math.random() * 5.8;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 2.5 + Math.random() * 2.5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: 1,
          decay: 0.011 + Math.random() * 0.01,
          gravity: 0.065,
          kind: 'spark',
          rotation: 0,
          rotationSpeed: 0,
        });
      }
    };

    const spawnConfettiWave = (count: number) => {
      const width = window.innerWidth;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: -20 - Math.random() * 140,
          vx: (Math.random() - 0.5) * 2.2,
          vy: 2.2 + Math.random() * 2.8,
          size: 6 + Math.random() * 5,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          alpha: 0.95,
          decay: 0.0032 + Math.random() * 0.0025,
          gravity: 0.025,
          kind: 'confetti',
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.14,
        });
      }
    };

    // Initial multi-burst firework sequence
    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnFireworkBurst(w * 0.25, h * 0.3, 44);
    spawnFireworkBurst(w * 0.75, h * 0.28, 44);
    spawnConfettiWave(65);

    const t1 = window.setTimeout(() => {
      spawnFireworkBurst(window.innerWidth * 0.5, window.innerHeight * 0.22, 54);
    }, 320);

    const t2 = window.setTimeout(() => {
      spawnFireworkBurst(window.innerWidth * 0.35, window.innerHeight * 0.4, 38);
      spawnFireworkBurst(window.innerWidth * 0.65, window.innerHeight * 0.38, 38);
      spawnConfettiWave(40);
    }, 760);

    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.985;
        p.alpha -= p.decay;
        p.rotation += p.rotationSpeed;

        if (p.alpha <= 0 || p.y > window.innerHeight + 40) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;

        if (p.kind === 'spark') {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
        }

        ctx.restore();
      }

      if (particles.length > 0) {
        animationFrameId = window.requestAnimationFrame(render);
      }
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [active, burstKey]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
}
