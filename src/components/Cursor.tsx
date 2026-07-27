import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/** A minimal ring cursor, spring-smoothed so it trails the pointer
 * softly instead of snapping to it. Expands over anything tagged
 * data-cursor-hover. Disabled on touch devices via CSS. */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 300, damping: 30, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 300, damping: 30, mass: 0.5 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest("[data-cursor-hover]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [x, y]);

  return (
    <motion.div
      className="brand-cursor"
      style={{
        position: "fixed",
        left: 0,
        top: 0,
        x: sx,
        y: sy,
        zIndex: 200,
        pointerEvents: "none",
        translateX: "-50%",
        translateY: "-50%",
        border: "1px solid var(--accent)",
      }}
      animate={{
        width: hovering ? 46 : 16,
        height: hovering ? 46 : 16,
        backgroundColor: hovering ? "rgba(245,245,244,0.08)" : "rgba(245,245,244,0)",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
    />
  );
}
