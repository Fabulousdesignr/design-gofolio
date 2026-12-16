import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { archiveProjects } from '../../data/featured';
import { FINE_POINTER, useMediaQuery } from '../../hooks/useMediaQuery';
import { EASE_OUT } from '../../lib/motion';

// The rest of the work as a typographic list. With a mouse, a preview of
// each project follows the cursor; on touch, small thumbnails sit inline.
export default function ArchiveList() {
  const fine = useMediaQuery(FINE_POINTER);
  const reduce = useReducedMotion();
  const preview = fine && !reduce;
  const [active, setActive] = useState(null);
  const listRef = useRef(null);

  const x = useSpring(useMotionValue(0), { stiffness: 160, damping: 22, mass: 0.6 });
  const y = useSpring(useMotionValue(0), { stiffness: 160, damping: 22, mass: 0.6 });

  const onMove = (event) => {
    if (!preview || !listRef.current) return;
    const rect = listRef.current.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
  };

  const current = archiveProjects.find((p) => p.id === active);

  return (
    <section aria-labelledby="archive-heading" className="border-t border-line py-24 md:py-32">
      <div className="site-shell">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="studio-label">(Archive)</p>
            <h2
              id="archive-heading"
              className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-bold leading-[0.95] tracking-[-0.05em] text-text-primary"
            >
              More from the <span className="font-serif-accent text-text-secondary">studio</span>
            </h2>
          </div>
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-sm font-medium text-text-primary transition-colors hover:text-signal"
          >
            All work
            <ArrowUpRight size={15} aria-hidden="true" className="ar-arrow" />
          </Link>
        </div>

        <div
          ref={listRef}
          className="relative mt-12"
          onPointerMove={onMove}
          onPointerLeave={() => setActive(null)}
        >
          <ul className="ar-list border-t border-line">
            {archiveProjects.map((project, i) => (
              <ArchiveRow
                key={project.id}
                project={project}
                index={i}
                onEnter={setActive}
                inlineThumb={!preview}
              />
            ))}
          </ul>

          {preview ? (
            <motion.div
              className="pointer-events-none absolute left-0 top-0 z-10"
              style={{ x, y }}
              aria-hidden="true"
            >
              <div className="w-[300px] -translate-x-1/2 -translate-y-1/2">
                <AnimatePresence mode="popLayout">
                  {current ? (
                    <motion.img
                      key={current.id}
                      src={current.image}
                      alt=""
                      className="aspect-[4/3] w-full rounded-2xl object-cover shadow-float"
                      initial={{
                        opacity: 0,
                        scale: 0.85,
                        rotate: -4,
                        clipPath: 'inset(50% 50% 50% 50% round 20px)',
                      }}
                      animate={{ opacity: 1, scale: 1, rotate: 0, clipPath: 'inset(0% 0% 0% 0% round 20px)' }}
                      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.55, ease: EASE_OUT }}
                    />
                  ) : null}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

// Rows get a soft rounded surface on hover and focus.
const ROW_LINK =
  'block -mx-3 rounded-2xl px-3 transition-colors duration-300 ease-fluid hover:bg-[rgba(244,241,234,0.03)]';

function ArchiveRow({ project, index, onEnter, inlineThumb }) {
  const inner = (
    <motion.div
      className="ar-row flex items-center gap-4 py-5 md:gap-8 md:py-6"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -5% 0px' }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: index * 0.04 }}
    >
      <span className="w-7 shrink-0 font-mono text-[10px] text-text-tertiary">
        {String(index + 1).padStart(2, '0')}
      </span>
      {inlineThumb ? (
        <img
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-11 w-14 shrink-0 rounded-[10px] object-cover"
        />
      ) : null}
      <span className="min-w-0 flex-1 truncate font-display text-[clamp(1.4rem,3vw,2.6rem)] font-semibold tracking-[-0.045em]">
        {project.title}
      </span>
      <span className="hidden text-sm text-text-tertiary sm:block">{project.category}</span>
      {project.href ? (
        <ArrowUpRight size={18} aria-hidden="true" className="ar-arrow shrink-0" />
      ) : (
        <span className="w-[18px] shrink-0" />
      )}
    </motion.div>
  );

  const shared = {
    onPointerEnter: () => onEnter(project.id),
    onFocus: () => onEnter(project.id),
    'data-cursor': project.href ? 'View' : undefined,
  };

  return (
    <li className="border-b border-line">
      {project.href && project.internal ? (
        <Link to={project.href} className={ROW_LINK} {...shared}>
          {inner}
        </Link>
      ) : project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className={ROW_LINK}
          {...shared}
        >
          {inner}
        </a>
      ) : (
        <div {...shared}>{inner}</div>
      )}
    </li>
  );
}
