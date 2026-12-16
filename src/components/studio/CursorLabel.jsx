import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { FINE_POINTER, useMediaQuery } from '../../hooks/useMediaQuery';
import { SPRING_CURSOR } from '../../lib/motion';

// A label that trails the native cursor over anything marked data-cursor="…".
// The native cursor always stays visible, so nothing becomes harder to use.
export default function CursorLabel() {
  const fine = useMediaQuery(FINE_POINTER);
  const reduce = useReducedMotion();

  if (!fine || reduce) return null;
  return <CursorLabelInner />;
}

function CursorLabelInner() {
  const [label, setLabel] = useState(null);
  const x = useSpring(useMotionValue(-100), SPRING_CURSOR);
  const y = useSpring(useMotionValue(-100), SPRING_CURSOR);

  useEffect(() => {
    const last = { x: -1, y: -1 };
    const read = (el) => {
      const target = el instanceof Element ? el.closest('[data-cursor]') : null;
      setLabel(target ? target.getAttribute('data-cursor') : null);
    };
    const onMove = (event) => {
      last.x = event.clientX;
      last.y = event.clientY;
      x.set(event.clientX + 18);
      y.set(event.clientY + 18);
      read(event.target);
    };
    // Content can move under a still pointer (clicks that open overlays,
    // scrolling). Hide on click and re-read what is under the pointer on scroll.
    const onDown = () => setLabel(null);
    const onScroll = () => {
      if (last.x >= 0) read(document.elementFromPoint(last.x, last.y));
    };
    const onLeave = () => setLabel(null);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('scroll', onScroll, { capture: true });
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [x, y]);

  return (
    <motion.div className="studio-cursor" style={{ x, y }} aria-hidden="true">
      <AnimatePresence>
        {label ? (
          <motion.span
            key={label}
            initial={{ opacity: 0, scale: 0.6, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.25 }}
            className="absolute left-0 top-0 inline-flex origin-top-left items-center gap-2 whitespace-nowrap rounded-full bg-paper px-3.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-paper-ink"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-paper-ink" />
            {label}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
