import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { featuredProjects } from '../../data/featured';
import { EASE_OUT, TRAVEL } from '../../lib/motion';
import ProjectVisual from './ProjectVisual';

// ── Composition ──────────────────────────────────────────────────────────
// Two cards, placed like objects in an exhibition: a larger piece low on the
// left and a smaller one high on the right, with the headline centred between
// them. Clicking either opens the index of all four featured projects.
//
// Positions are % of the stage. Widths take the smaller of a vw and a vh
// value so short laptop screens get a proportionally smaller composition.
// depth 0 = far, 1 = near: near cards are larger and respond more to the mouse.
const HERO_IDS = ['applyflow', 'nuvotrain'];

const DESKTOP_SLOTS = {
  applyflow: {
    left: '4%',
    top: '47%',
    width: 'clamp(220px, min(23vw, 36vh), 440px)',
    depth: 0.9,
    rot: -3,
  },
  nuvotrain: {
    left: '75%',
    top: '15%',
    width: 'clamp(190px, min(19vw, 30vh), 370px)',
    depth: 0.6,
    rot: 2.5,
  },
};

// Mobile and portrait tablet: the two cards stagger above the headline.
const MOBILE_SLOTS = {
  applyflow: { left: '4%', top: '7%', width: 'min(60vw, 28svh)', depth: 0.9, rot: -3 },
  nuvotrain: { left: '44%', top: '58%', width: 'min(50vw, 24svh)', depth: 0.6, rot: 2.5 },
};

// Each card drifts on its own slow loop, a few pixels at most.
function drift(i, depth) {
  const amp = 3 + depth * 4;
  return {
    '--fx': `${(i % 2 ? -1 : 1) * amp * 0.5}px`,
    '--fy': `${amp}px`,
    '--fr': `${(i % 2 ? -1 : 1) * (0.3 + depth * 0.3)}deg`,
    '--fd': `${11 + i * 2}s`,
    '--fdelay': `${-i * 3}s`,
  };
}

let hasEntered = false; // the entrance plays once per page load, not on every return

export default function FloatingGallery({ open, onOpen, ready, desktop, parallax }) {
  const [settling, setSettling] = useState(false);
  const [entered] = useState(() => hasEntered);
  const timer = useRef(null);

  // Pointer position in [-1, 1], smoothed. One listener drives both cards.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 40, damping: 20, mass: 0.9 });
  const my = useSpring(rawY, { stiffness: 40, damping: 20, mass: 0.9 });

  useEffect(() => {
    if (!parallax || open) return undefined;
    const onMove = (event) => {
      rawX.set((event.clientX / window.innerWidth) * 2 - 1);
      rawY.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [parallax, open, rawX, rawY]);

  useEffect(() => {
    if (ready) hasEntered = true;
  }, [ready]);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Card state resets when the index closes.
  const [lastOpen, setLastOpen] = useState(open);
  if (lastOpen !== open) {
    setLastOpen(open);
    if (!open) setSettling(false);
  }

  const handleOpen = (id, event) => {
    if (open || settling) return;
    // Let the cards ease back to rest before they travel into the index.
    setSettling(true);
    rawX.set(0);
    rawY.set(0);
    const origin = event?.clientX
      ? { x: event.clientX, y: event.clientY }
      : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    timer.current = setTimeout(() => onOpen(id, origin), parallax ? 220 : 0);
  };

  const slots = desktop ? DESKTOP_SLOTS : MOBILE_SLOTS;
  const cards = HERO_IDS.map((id) => featuredProjects.find((p) => p.id === id)).filter(Boolean);

  return (
    <div className={`fg-stage ${settling ? 'is-settling' : ''}`}>
      {cards.map((project, i) => (
        <FloatingCard
          key={project.id}
          project={project}
          number={featuredProjects.indexOf(project) + 1}
          slot={slots[project.id]}
          index={i}
          mx={mx}
          my={my}
          open={open}
          ready={ready}
          entered={entered}
          onOpen={handleOpen}
          parallax={parallax}
        />
      ))}
    </div>
  );
}

function useDepthMotion(mx, my, depth) {
  return {
    x: useTransform(mx, (v) => v * depth * -20),
    y: useTransform(my, (v) => v * depth * -14),
    rotateY: useTransform(mx, (v) => v * depth * 5),
    rotateX: useTransform(my, (v) => v * depth * -4),
  };
}

function entrance(entered, ready, i) {
  if (entered) return { initial: false, animate: { opacity: 1, y: 0 } };
  return {
    initial: { opacity: 0, y: 60 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1.4, ease: EASE_OUT, delay: 0.5 + i * 0.18 },
  };
}

function FloatingCard({ project, number, slot, index, mx, my, open, ready, entered, onOpen, parallax }) {
  const depthMotion = useDepthMotion(mx, my, slot.depth);

  return (
    <motion.div
      className="fg-slot"
      style={{ left: slot.left, top: slot.top, width: slot.width, zIndex: 20 + index }}
      {...entrance(entered, ready, index)}
    >
      <motion.div style={parallax ? { ...depthMotion, transformPerspective: 1400 } : undefined}>
        <div className="fg-float" style={drift(index, slot.depth)}>
          <button
            type="button"
            className="fg-card"
            onClick={(event) => onOpen(project.id, event)}
            data-cursor="Explore"
            aria-label={`${project.title}, ${project.category}. Open the project index`}
            tabIndex={open ? -1 : 0}
          >
            <motion.span
              className="fg-label"
              animate={{ opacity: open ? 0 : 1, y: open ? 8 : 0 }}
              transition={{ duration: 0.35 }}
              aria-hidden="true"
            >
              <span>{String(number).padStart(2, '0')}</span>
              <strong>{project.title}</strong>
            </motion.span>

            {/* The frame is the shared element: it travels into the index. */}
            {!open ? (
              <motion.span
                layoutId={`project-frame-${project.id}`}
                className="fg-frame block"
                style={{ aspectRatio: project.ratio, rotate: slot.rot, borderRadius: 14 }}
                transition={{ layout: TRAVEL, rotate: TRAVEL }}
              >
                <ProjectVisual project={project} eager small />
              </motion.span>
            ) : (
              <span className="block" style={{ aspectRatio: project.ratio }} />
            )}

            <span className="fg-meta mt-3 block" aria-hidden="true">
              <span className="studio-label">{project.category}</span>
            </span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
