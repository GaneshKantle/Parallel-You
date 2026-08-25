"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  a: number;
  tw: number;
};

export function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let stars: Star[] = [];
    let frame = 0;
    let raf = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    const prefersFine = window.matchMedia("(pointer: fine)").matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const density = width < 768 ? 70 : 140;
      stars = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.2,
        a: Math.random() * 0.6 + 0.15,
        tw: Math.random() * Math.PI * 2,
      }));
    };

    const onMove = (event: PointerEvent) => {
      pointerX = event.clientX / window.innerWidth;
      pointerY = event.clientY / window.innerHeight;
    };

    const draw = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      ctx.clearRect(0, 0, width, height);
      const drift = reduced ? 0 : frame * 0.012;
      const px = prefersFine && !reduced ? (pointerX - 0.5) * 12 : 0;
      const py = prefersFine && !reduced ? (pointerY - 0.5) * 12 : 0;

      for (const star of stars) {
        const twinkle = reduced ? 1 : 0.65 + Math.sin(star.tw + frame * 0.008) * 0.35;
        ctx.beginPath();
        ctx.fillStyle = `rgba(242, 239, 233, ${star.a * twinkle})`;
        const x = ((star.x + px + drift) % width + width) % width;
        const y = ((star.y + py) % height + height) % height;
        ctx.arc(x, y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      frame += 1;
      if (!reduced) {
        raf = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    if (prefersFine && !reduced) {
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
