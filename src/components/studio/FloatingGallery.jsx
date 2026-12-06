import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { ambientShots, featuredProjects } from '../../data/featured';
import { EASE_OUT, TRAVEL } from '../../lib/motion';
import ProjectVisual from './ProjectVisual';

// ── Composition ──────────────────────────────────────────────────────────
// Positions are % of the stage; widths are viewport-relative so the
// composition keeps its shape across screen sizes. depth 0 = far, 1 = near.
// Near cards are larger, move more with the mouse and sit in front.
// Widths take the smaller of a vw and a vh value, so short laptop screens get
// a proportionally smaller composition instead of cards colliding with the copy.
const DESKTOP_SLOTS = {
  bizdecode: {
    left: '4.5%',
    top: '13%',
    width: 'clamp(170px, min(17vw, 25vh), 330px)',
    depth: 0.7,
    rot: -4,
    z: 18,
  },
  loodle: {
    left: '29%',
    top: '10%',
    width: 'clamp(150px, min(14.5vw, 22vh), 290px)',
    depth: 0.45,
    rot: 4.5,
    z: 14,
  },
  applyflow: {
    left: '49%',
    top: '12%',
    width: 'clamp(280px, min(26vw, 41vh), 520px)',
    depth: 1,
    rot: -2.5,
    z: 30,
  },
  adsight: {
    left: '79.5%',
    top: '17%',
    width: 'clamp(150px, min(15vw, 23vh), 290px)',
    depth: 0.65,
    rot: 4,
    z: 24,
  },
  shyne: {
    left: '64%',
    top: '49%',
    width: 'clamp(220px, min(21vw, 33vh), 420px)',
    depth: 0.9,
    rot: 2,
    z: 28,
  },
  moneylink: {
    left: '87.5%',
    top: '56%',
    width: 'clamp(120px, min(10.5vw, 16vh), 210px)',
    depth: 0.55,
    rot: -5.5,
    z: 22,
  },
};

// Mobile and portrait tablet: a looser two-column collage so every card keeps
// its label visible. Widths are capped by height so tablets scale down too.
const MOBILE_SLOTS = {
  bizdecode: { left: '3%', top: '11%', width: 'min(40vw, 18.5svh)', depth: 0.7, rot: -5, z: 24 },
  applyflow: { left: '41%', top: '8%', width: 'min(56vw, 26svh)', depth: 1, rot: 3, z: 30 },
  shyne: { left: '2%', top: '45%', width: 'min(50vw, 23svh)', depth: 0.9, rot: 2, z: 32 },
  moneylink: { left: '61%', top: '43%', width: 'min(30vw, 14svh)', depth: 0.6, rot: -6, z: 34 },
  loodle: { left: '6%', top: '76%', width: 'min(40vw, 18.5svh)', depth: 0.45, rot: -3, z: 22 },
  adsight: { left: '55%', top: '73%', width: 'min(34vw, 16svh)', depth: 0.5, rot: 4, z: 20 },
};

// Background screens for depth (desktop only, decorative).
const AMBIENT_SLOTS = {
  'amb-nuvotrain': { left: '1.5%', top: '49%', width: '8.5vw', depth: 0.18, rot: -6, z: 6 },
  'amb-shove': { left: '95%', top: '66%', width: '11vw', depth: 0.25, rot: 7, z: 6 },
  'amb-research': { left: '34%', top: '34%', width: '7vw', depth: 0.15, rot: 8, z: 4 },
};

// Each card drifts on its own loop so the stage never moves in lockstep.
function drift(i, depth) {
  const amp = 4 + depth * 8;
  return {
    '--fx': `${(i % 2 ? -1 : 1) * amp * 0.6}px`,
    '--fy': `${amp}px`,
    '--fr': `${(i % 3 === 0 ? -1 : 1) * (0.5 + depth * 0.6)}deg`,
    '--fd': `${8 + ((i * 1.7) % 5)}s`,
    '--fdelay': `${-i * 1.3}s`,
  };
}

let hasEntered = false; // the entrance plays once per page load, not on every return

export default function FloatingGallery({ open, onOpen, ready, desktop, parallax }) {
  const [hovered, setHovered] = useState(null);
  const [settling, setSettling] = useState(false);
  const [entered] = useState(() => hasEntered);
  const timer = useRef(null);

  // Pointer position in [-1, 1], smoothed. One listener drives every card.
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 50, damping: 18, mass: 0.8 });
  const my = useSpring(rawY, { stiffness: 50, damping: 18, mass: 0.8 });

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

  // Card states reset when the index closes.
  const [lastOpen, setLastOpen] = useState(open);
  if (lastOpen !== open) {
    setLastOpen(open);
    if (!open) {
      setSettling(false);
      setHovered(null);
    }
  }

  const handleOpen = (id, event) => {
    if (open || settling) return;
    // Let every card ease back to rest before the composition reorganises,
    // so the travel starts from a calm, readable position.
    setSettling(true);
    rawX.set(0);
    rawY.set(0);
    const origin = event?.clientX
      ? { x: event.clientX, y: event.clientY }
      : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    timer.current = setTimeout(() => onOpen(id, origin), parallax ? 220 : 0);
  };

  const slots = desktop ? DESKTOP_SLOTS : MOBILE_SLOTS;

  return (
    <div
      className={`fg-stage ${hovered ? 'has-hover' : ''} ${settling ? 'is-settling' : ''}`}
      onPointerLeave={() => setHovered(null)}
    >
      {desktop
        ? ambientShots
            .filter((shot) => AMBIENT_SLOTS[shot.id])
            .map((shot, i) => (
              <AmbientCard
                key={shot.id}
                shot={shot}
                slot={AMBIENT_SLOTS[shot.id]}
                index={i}
                mx={mx}
                my={my}
                open={open}
                ready={ready}
                entered={entered}
              />
            ))
        : null}

      {featuredProjects.map((project, i) => (
        <FloatingCard
          key={project.id}
          project={project}
          slot={slots[project.id]}
          index={i}
          mx={mx}
          my={my}
          open={open}
          ready={ready}
          entered={entered}
          hovered={hovered === project.id}
          onHover={setHovered}
          onOpen={handleOpen}
          parallax={parallax}
        />
      ))}
    </div>
  );
}

function useDepthMotion(mx, my, depth) {
  return {
    x: useTransform(mx, (v) => v * depth * -38),
    y: useTransform(my, (v) => v * depth * -26),
    rotateY: useTransform(mx, (v) => v * depth * 9),
    rotateX: useTransform(my, (v) => v * depth * -7),
  };
}

function entrance(entered, ready, depth, i, base = 0.15) {
  if (entered) return { initial: false, animate: { opacity: 1, y: 0, scale: 1 } };
  return {
    initial: { opacity: 0, y: 90 + depth * 120, scale: 0.82 },
    animate: ready ? { opacity: 1, y: 0, scale: 1 } : undefined,
    transition: { duration: 1.4, ease: EASE_OUT, delay: base + i * 0.09 + (1 - depth) * 0.25 },
  };
}

function FloatingCard({
  project,
  slot,
  index,
  mx,
  my,
  open,
  ready,
  entered,
  hovered,
  onHover,
  onOpen,
  parallax,
}) {
  const depthMotion = useDepthMotion(mx, my, slot.depth);
  const shade = Math.max(0, (1 - slot.depth) * 0.45);

  return (
    <motion.div
      className={`fg-slot ${hovered ? 'is-hover' : ''}`}
      style={{ left: slot.left, top: slot.top, width: slot.width, zIndex: hovered ? 60 : slot.z }}
      {...entrance(entered, ready, slot.depth, index)}
    >
      <motion.div style={parallax ? { ...depthMotion, transformPerspective: 1200 } : undefined}>
        <div className="fg-float" style={drift(index, slot.depth)}>
          <button
            type="button"
            className="fg-card"
            onClick={(event) => onOpen(project.id, event)}
            onPointerEnter={() => onHover(project.id)}
            onFocus={() => onHover(project.id)}
            onBlur={() => onHover(null)}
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
              <span className="text-signal">{String(index + 1).padStart(2, '0')}</span>
              <strong>{project.title}</strong>
            </motion.span>

            {/* The frame is the shared element: it travels into the index. */}
            {!open ? (
              <motion.span
                layoutId={`project-frame-${project.id}`}
                className="fg-frame block"
                style={{ aspectRatio: project.ratio, rotate: slot.rot, borderRadius: 4 }}
                transition={{ layout: TRAVEL, rotate: TRAVEL }}
              >
                <ProjectVisual project={project} eager small />
                <span className="fg-shade" style={{ '--shade': shade }} />
              </motion.span>
            ) : (
              <span className="block" style={{ aspectRatio: project.ratio }} />
            )}

            <span className="fg-meta mt-2.5 block" aria-hidden="true">
              <span className="studio-label">{project.category}</span>
            </span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function AmbientCard({ shot, slot, index, mx, my, open, ready, entered }) {
  const depthMotion = useDepthMotion(mx, my, slot.depth);

  return (
    <motion.div
      className="fg-slot fg-ambient pointer-events-none"
      style={{ left: slot.left, top: slot.top, width: slot.width, zIndex: slot.z }}
      aria-hidden="true"
      {...entrance(entered, ready, slot.depth, index, 0.5)}
    >
      <motion.div style={depthMotion}>
        <motion.div
          animate={{ opacity: open ? 0 : 1, scale: open ? 0.7 : 1 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
        >
          <div className="fg-float" style={drift(index + 7, slot.depth)}>
            <div
              className="fg-frame"
              style={{ aspectRatio: shot.ratio, rotate: `${slot.rot}deg`, borderRadius: 3 }}
            >
              <img src={shot.image} alt="" loading="lazy" decoding="async" draggable="false" />
              <span className="fg-shade" style={{ '--shade': 0.62 }} />
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
