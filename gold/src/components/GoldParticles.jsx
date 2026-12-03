import React, { useEffect, useRef } from 'react';

/**
 * Lightweight, GPU-friendly golden dust particle field.
 * Respects prefers-reduced-motion and caps particle count for mobile performance.
 */
export default function GoldParticles({ active = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');

    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = width < 768 ? 28 : 54;
    const particles = Array.from({ length: count }, (_, i) => {
      const nearCenter = i < count * 0.45;
      const angle = Math.random() * Math.PI * 2;
      const radius = nearCenter ? 40 + Math.random() * 170 : Math.random() * Math.max(width, height) * 0.55;
      return {
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius * 0.75,
        size: 0.7 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.08 - Math.random() * 0.24,
        alpha: 0.12 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        speed: 0.012 + Math.random() * 0.02,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.speed;

        if (p.y < -10) p.y = height + 10;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const twinkle = (Math.sin(p.phase) + 1) * 0.5;
        const opacity = p.alpha * (0.35 + twinkle * 0.65);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 196, 107, ${opacity.toFixed(3)})`;
        ctx.fill();
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-10 w-full h-full"
      aria-hidden="true"
    />
  );
}
