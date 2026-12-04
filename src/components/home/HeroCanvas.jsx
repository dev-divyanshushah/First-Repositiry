import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../lib/motion';

/**
 * Interactive 3D-projected network constellation and flowing data particle canvas
 * representing connected operations, people, intelligence, and technology.
 */
export default function HeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent))) {
      return undefined;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reduced = prefersReducedMotion();
    let animId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: 0.65, y: 0.45, active: false };

    const NODE_COUNT = 46;
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => {
      const angle = (i / NODE_COUNT) * Math.PI * 2;
      const radius = 0.16 + ((i * 37) % 100) / 280;
      return {
        bx: 0.68 + Math.cos(angle) * radius * 0.85,
        by: 0.5 + Math.sin(angle) * radius * 1.1,
        z: 0.4 + ((i * 19) % 100) / 140,
        vx: (Math.sin(i * 1.7) * 0.00022),
        vy: (Math.cos(i * 2.3) * 0.00022),
        size: i % 5 === 0 ? 3.2 : 1.8,
        accent: i % 4 === 0 ? '#72d6b8' : i % 3 === 0 ? '#0e9f77' : '#4e8fa4',
      };
    });

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 720;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural grid
      ctx.strokeStyle = 'rgba(114, 214, 184, 0.045)';
      ctx.lineWidth = 1;
      const gridStep = 64;
      const offsetX = reduced ? 0 : (time * 0.008) % gridStep;
      for (let x = -gridStep + offsetX; x < width; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & project nodes
      const projected = nodes.map((n, idx) => {
        if (!reduced) {
          n.bx += n.vx + Math.sin(time * 0.0004 + idx) * 0.00008;
          n.by += n.vy + Math.cos(time * 0.00035 + idx) * 0.00008;
          if (n.bx < 0.25 || n.bx > 0.96) n.vx *= -1;
          if (n.by < 0.12 || n.by > 0.88) n.vy *= -1;
        }
        const px = n.bx * width + (pointer.active ? (pointer.x - 0.5) * 28 * n.z : 0);
        const py = n.by * height + (pointer.active ? (pointer.y - 0.5) * 22 * n.z : 0);
        return { x: px, y: py, z: n.z, size: n.size, accent: n.accent };
      });

      // Draw connections
      const maxDist = Math.min(width, height) * 0.24;
      for (let i = 0; i < projected.length; i += 1) {
        for (let j = i + 1; j < projected.length; j += 1) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.28;
            ctx.strokeStyle = `rgba(114, 214, 184, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      projected.forEach((p) => {
        ctx.fillStyle = p.accent;
        ctx.globalAlpha = 0.45 + p.z * 0.45;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / (rect.width || 1);
      pointer.y = (e.clientY - rect.top) / (rect.height || 1);
      pointer.active = true;
    };

    const parent = canvas.parentElement;
    parent?.addEventListener('pointermove', handlePointerMove, { passive: true });

    if (reduced) {
      drawFrame(0);
    } else {
      const loop = (t) => {
        drawFrame(t);
        animId = window.requestAnimationFrame(loop);
      };
      animId = window.requestAnimationFrame(loop);
    }

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      parent?.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      aria-hidden="true"
    />
  );
}
