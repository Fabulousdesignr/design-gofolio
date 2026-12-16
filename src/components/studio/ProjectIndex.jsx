import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProjectLink from './ProjectLink';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { featuredProjects } from '../../data/featured';
import { EASE_IN_OUT, EASE_OUT, TRAVEL } from '../../lib/motion';
import ProjectVisual from './ProjectVisual';

// Full-screen index of the four featured projects. The two hero cards fly
// into their preview slots here (shared layoutId), so opening it reads as the
// composition reorganising itself rather than a new page appearing.
export default function ProjectIndex({ open, focusId, origin, onClose }) {
  return (
    <AnimatePresence>
      {open ? <IndexPanel key="index" focusId={focusId} origin={origin} onClose={onClose} /> : null}
    </AnimatePresence>
  );
}

function ratioNumber(ratio) {
  const [w, h] = ratio.split('/').map((n) => parseFloat(n));
  return w / h;
}

function IndexPanel({ focusId, origin, onClose }) {
  const [highlight, setHighlight] = useState(focusId);
  const scroller = useRef(null);
  const closeRef = useRef(null);
  const reduce = useReducedMotion();

  // Modal behaviour: close on Escape, keep focus inside, and hand focus back
  // to whatever opened the index. The page underneath is not scroll-locked by
  // toggling <html> overflow (that forces a full-page relayout mid-transition);
  // the index covers the viewport and its own scroller contains overscroll.
  useEffect(() => {
    const previous = document.activeElement;
    const focusTimer = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 60);

    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab' && scroller.current) {
        const nodes = scroller.current.querySelectorAll('a[href], button:not([disabled])');
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [onClose]);

  // When a specific card was clicked, bring its row into view once the
  // travel has landed, and let the highlight fade after a moment.
  useEffect(() => {
    if (!focusId) return undefined;
    const t1 = setTimeout(() => {
      const row = scroller.current?.querySelector(`[data-row="${focusId}"]`);
      if (row && scroller.current) {
        const top = row.offsetTop - scroller.current.clientHeight * 0.22;
        if (top > 40) scroller.current.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
      }
    }, 950);
    const t2 = setTimeout(() => setHighlight(null), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [focusId, reduce]);

  // Ink wipe: a small circle scaled up from the click point. A small layer
  // scaled on the compositor is far cheaper for integrated GPUs than
  // rasterising a viewport-sized circle or animating clip-path.
  const [wipe] = useState(() => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const x = origin?.x ?? w / 2;
    const y = origin?.y ?? h / 2;
    const r = Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y))) + 8;
    const base = 100;
    return { left: x - base / 2, top: y - base / 2, size: base, scale: (r * 2) / base };
  });

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Project index"
      className="fixed inset-0 z-[70]"
      // On close the whole panel fades as one, while the frames fly home.
      exit={{ opacity: 0, transition: { duration: 0.45, delay: 0.1, ease: EASE_OUT } }}
    >
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute rounded-full bg-[#070708]"
          style={{ left: wipe.left, top: wipe.top, width: wipe.size, height: wipe.size }}
          initial={{ scale: 0 }}
          animate={{ scale: wipe.scale }}
          transition={{ duration: 0.85, ease: EASE_IN_OUT }}
        />
      </div>

      <motion.div
        ref={scroller}
        layoutScroll
        className="relative h-full overflow-y-auto overscroll-contain"
      >
        <header className="sticky top-0 z-20 border-b border-line bg-[#070708]">
          <motion.div
            className="site-shell flex h-16 items-center justify-between gap-4 will-change-transform md:h-[72px]"
            initial={{ opacity: 0, y: -12 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { delay: 0.45, duration: 0.6, ease: EASE_OUT },
            }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            <p className="flex items-baseline gap-3">
              <span className="font-display text-lg font-semibold tracking-[-0.03em] text-text-primary">
                Index
              </span>
              <span className="studio-label">
                {String(featuredProjects.length).padStart(2, '0')} featured
              </span>
            </p>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="group inline-flex items-center gap-3 border border-line-strong px-3.5 py-2 text-[12px] font-medium text-text-primary transition-colors hover:border-text-secondary"
            >
              <span className="hidden sm:inline">Back to gallery</span>
              <span className="sm:hidden">Close</span>
              <span className="hidden font-mono text-[9px] tracking-[0.12em] text-text-tertiary sm:inline">
                ESC
              </span>
              <X
                size={14}
                className="transition-transform duration-500 group-hover:rotate-90"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        </header>

        <div className="site-shell pb-24 pt-10 md:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            style={{ willChange: 'transform' }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { delay: 0.5, duration: 0.9, ease: EASE_OUT },
            }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between"
          >
            <h2 className="font-display text-[clamp(2.4rem,5.5vw,5rem)] font-bold leading-[0.95] tracking-[-0.05em] text-text-primary">
              Selected <span className="font-serif-accent text-text-secondary">projects</span>
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
              Four products where design, AI and engineering meet. Open any project for the full
              case study.
            </p>
          </motion.div>

          <ul className="border-t border-line">
            {featuredProjects.map((project, i) => (
              <IndexRow
                key={project.id}
                project={project}
                order={i}
                number={i + 1}
                highlighted={highlight === project.id}
              />
            ))}
          </ul>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { delay: 0.9, duration: 0.6 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="studio-label">More work: SaaS, fintech, gaming and the web</p>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-text-primary transition-colors hover:text-text-secondary"
            >
              Open the full archive
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function IndexRow({ project, order, number, highlighted }) {
  const r = ratioNumber(project.ratio);
  const frameWidth = `min(100%, ${Math.round(340 * r)}px)`;

  const textIn = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { delay: 0.5 + order * 0.07, duration: 0.8, ease: EASE_OUT },
    },
    exit: { opacity: 0, transition: { duration: 0.18 } },
  };

  const body = (
    <div className="grid grid-cols-1 gap-7 py-9 md:grid-cols-12 md:items-center md:gap-10 md:py-12">
      <div className="order-2 md:order-1 md:col-span-6">
        <motion.div {...textIn} className="will-change-transform">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono text-[11px] text-text-tertiary">
              {String(number).padStart(2, '0')}
            </span>
            <span className="studio-label">{project.category}</span>
            <StatusTag project={project} />
          </div>
          <h3 className="ix-title mt-4 font-display text-[clamp(2.2rem,4.4vw,4rem)] font-bold leading-[0.95] tracking-[-0.045em] text-text-primary">
            {project.title}
          </h3>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-text-secondary">
            {project.description}
          </p>
          <p
            className={`mt-7 inline-flex items-center gap-2 text-sm font-medium ${
              project.href ? 'text-text-primary' : 'text-text-tertiary'
            }`}
          >
            {project.hrefLabel}
            {project.href ? (
              <ArrowUpRight size={15} aria-hidden="true" className="ar-arrow" />
            ) : null}
          </p>
        </motion.div>
      </div>

      <div className="order-1 flex md:order-2 md:col-span-6 md:justify-end">
        <motion.div
          layoutId={`project-frame-${project.id}`}
          className="ix-frame relative overflow-hidden bg-bg-elevated"
          style={{ aspectRatio: project.ratio, width: frameWidth, borderRadius: 2, rotate: 0 }}
          transition={{ layout: TRAVEL, rotate: TRAVEL }}
        >
          <ProjectVisual project={project} eager small />
        </motion.div>
      </div>
    </div>
  );

  return (
    <li
      data-row={project.id}
      className={`ix-row border-b border-line ${highlighted ? 'is-focus' : ''}`}
    >
      {project.href ? (
        <ProjectLink
          project={project}
          className="ar-row block outline-offset-[-2px] md:px-6"
          data-cursor={project.external ? 'Visit' : 'Open'}
          aria-label={`${project.title}: ${project.hrefLabel}${project.external ? ' (opens in a new tab)' : ''}`}
        >
          {body}
        </ProjectLink>
      ) : (
        <div className="md:px-6" data-cursor="In development">
          {body}
        </div>
      )}
    </li>
  );
}

export function StatusTag({ project }) {
  const live = project.status === 'Live';
  const dev = project.inDevelopment;
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-1 font-mono text-[9px] uppercase tracking-[0.12em] ${
        dev
          ? 'border-signal-border bg-signal-soft text-signal'
          : live
            ? 'border-line-strong text-text-primary'
            : 'border-line text-text-secondary'
      }`}
    >
      {dev || live ? (
        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
      ) : null}
      {project.status}
    </span>
  );
}
