import { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * MagneticButton — subtle cursor-attracted spring wrapper for CTAs.
 * Respects touch devices naturally (no pointer offset on coarse pointers).
 */
export default function MagneticButton({
  children,
  className = "",
  strength = 0.28,
  as = "button",
  ...props
}) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * strength;
    const y = (e.clientY - (top + height / 2)) * strength;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const MotionTag = as === "a" ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 260, damping: 18, mass: 0.4 }}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
