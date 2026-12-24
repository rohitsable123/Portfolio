import React, { useEffect, useRef } from 'react';
import { useWorldStore } from '../store/worldStore';
import { useReducedMotion } from '../hooks/useMediaHooks';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alpha: number;
}

/**
 * High-performance Canvas 2D particle constellation simulator for Recruiter Mode.
 * Uses squared-distance culling, DPR clamping, and compositor-isolated rendering
 * for silky-smooth scrolling on desktop and mobile.
 */
export const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const theme = useWorldStore((s) => s.theme);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isDay = theme === 'day';
    const nodeRGB = isDay ? '154, 82, 24' : '232, 180, 92';
    const lineRGB = isDay ? '164, 102, 42' : '220, 168, 86';
    const accentRGB = isDay ? '180, 83, 9' : '251, 206, 128';
    const maxLinkOp = isDay ? 0.2 : 0.26;
    const maxMouseOp = isDay ? 0.3 : 0.4;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let animId = 0;

    const mouse = { x: -9999, y: -9999, active: false };

    const initParticles = (): Particle[] => {
      const area = width * height;
      const count = Math.max(28, Math.min(62, Math.round(area / 24000)));
      return Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: 1.4 + Math.random() * 1.9,
        alpha: 0.28 + Math.random() * 0.38,
      }));
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let particles = initParticles();
    let linkDist = width < 768 ? 95 : 132;
    let linkDistSq = linkDist * linkDist;
    const mouseDist = 165;
    const mouseDistSq = mouseDist * mouseDist;

    const onResize = () => {
      resize();
      particles = initParticles();
      linkDist = width < 768 ? 95 : 132;
      linkDistSq = linkDist * linkDist;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const onMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave, { passive: true });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!reducedMotion) {
          p.x += p.vx;
          p.y += p.vy;

          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < mouseDistSq && dSq > 324) {
              const dist = Math.sqrt(dSq);
              const force = (1 - dist / mouseDist) * 0.011;
              p.vx += (dx / dist) * force;
              p.vy += (dy / dist) * force;
            }
          }

          p.vx *= 0.996;
          p.vy *= 0.996;

          const speedSq = p.vx * p.vx + p.vy * p.vy;
          if (speedSq > 0.5184) {
            const s = 0.72 / Math.sqrt(speedSq);
            p.vx *= s;
            p.vy *= s;
          }

          if (p.x < -12) p.x = width + 12;
          if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          if (p.y > height + 12) p.y = -12;
        }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < linkDistSq) {
            const op = (1 - Math.sqrt(dSq) / linkDist) * maxLinkOp;
            ctx.strokeStyle = `rgba(${lineRGB}, ${op.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const dx = mouse.x - a.x;
          const dy = mouse.y - a.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < mouseDistSq) {
            const op = (1 - Math.sqrt(dSq) / mouseDist) * maxMouseOp;
            ctx.strokeStyle = `rgba(${accentRGB}, ${op.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw particle dots
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = `rgba(${nodeRGB}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [theme, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-90"
      style={{ transform: 'translateZ(0)', willChange: 'transform' }}
    />
  );
};
