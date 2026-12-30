import { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * BentoCard — Glassmorphic card with cursor-tracking radial spotlight glow.
 */
export default function BentoCard({
  children,
  className = "",
  spotlightColor = "rgba(139, 92, 246, 0.16)",
  delay = 0,
  ...props
}) {
  const cardRef = useRef(null);
  const [spot, setSpot] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true
    });
  };

  const handleMouseLeave = () => {
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      className={`bento-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      <div
        className="bento-spotlight"
        aria-hidden="true"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${spot.x}px ${spot.y}px, ${spotlightColor}, transparent 65%)`
        }}
      />
      <div className="bento-card-inner">{children}</div>
    </motion.div>
  );
}
