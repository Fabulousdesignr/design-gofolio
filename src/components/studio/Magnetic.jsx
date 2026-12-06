import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { FINE_POINTER, useMediaQuery } from '../../hooks/useMediaQuery';

// Pulls its child gently toward the pointer. Mouse/trackpad only, and off for
// reduced motion, so touch users get a normal button.
export default function Magnetic({ children, strength = 0.32, className = '' }) {
  const ref = useRef(null);
  const fine = useMediaQuery(FINE_POINTER);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16, mass: 0.5 });
  const active = fine && !reduce;

  const onMove = (event) => {
    if (!active || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={active ? { x, y } : undefined}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
