import { useEffect, useRef } from "react";

/**
 * TechBackgroundCanvas
 * Deep cosmic starfield with gentle twinkle + subtle mouse-reactive violet/blue halo.
 * Lightweight, GPU-friendly, respects prefers-reduced-motion.
 */
export default function TechBackgroundCanvas() {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer =
      window.matchMedia && window.matchMedia("(pointer: fine)").matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId = 0;
    let width = 0;
    let height = 0;
    let stars = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(110, Math.floor((width * height) / 14500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.35 + 0.35,
        baseAlpha: Math.random() * 0.55 + 0.12,
        speed: Math.random() * 0.014 + 0.004,
        phase: Math.random() * Math.PI * 2,
        tint:
          Math.random() > 0.72
            ? "167, 139, 250"
            : Math.random() > 0.5
              ? "125, 211, 252"
              : "241, 245, 249"
      }));
    };

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const twinkle = prefersReduced ? 1 : 0.65 + 0.35 * Math.sin(time * s.speed * 0.12 + s.phase);
        const alpha = s.baseAlpha * twinkle;
        ctx.beginPath();
        ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!prefersReduced) {
        animId = requestAnimationFrame(draw);
      }
    };

    resize();
    draw(0);
    window.addEventListener("resize", resize);

    let pointerRaf = 0;
    let targetX = width * 0.5;
    let targetY = height * 0.35;
    let currentX = targetX;
    let currentY = targetY;

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const animateGlow = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 240}px, ${currentY - 240}px, 0)`;
      }
      pointerRaf = requestAnimationFrame(animateGlow);
    };

    if (isFinePointer && !prefersReduced) {
      window.addEventListener("pointermove", handleMove, { passive: true });
      pointerRaf = requestAnimationFrame(animateGlow);
    }

    return () => {
      cancelAnimationFrame(animId);
      cancelAnimationFrame(pointerRaf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
    };
  }, []);

  return (
    <div className="cosmic-backdrop" aria-hidden="true">
      <div className="cosmic-nebula cosmic-nebula-1" />
      <div className="cosmic-nebula cosmic-nebula-2" />
      <div className="cosmic-grid-overlay" />
      <canvas ref={canvasRef} className="cosmic-starfield" />
      <div ref={glowRef} className="cursor-ambient-glow" />
      <div className="cosmic-vignette" />
    </div>
  );
}
