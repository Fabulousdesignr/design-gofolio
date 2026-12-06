import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { featuredProjects } from '../../data/featured';
import { DESKTOP, useMediaQuery } from '../../hooks/useMediaQuery';
import { EASE_OUT } from '../../lib/motion';
import Magnetic from './Magnetic';
import ProjectVisual from './ProjectVisual';
import { StatusTag } from './ProjectIndex';

// Each featured project gets a full-height scene. On desktop the scenes are
// sticky, so every new project slides over the last one, which recedes.
export default function ProjectScenes() {
  const ref = useRef(null);
  const desktop = useMediaQuery(DESKTOP);
  const reduce = useReducedMotion();
  const stacked = desktop && !reduce;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <section id="work" aria-labelledby="work-heading" className="relative border-t border-line">
      <div className="site-shell flex flex-col gap-6 py-20 md:flex-row md:items-end md:justify-between md:py-28">
        <div>
          <motion.p
            className="studio-label"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            (Selected work, 2024 to now)
          </motion.p>
          <h2
            id="work-heading"
            className="mt-5 font-display text-[clamp(2.4rem,6vw,5.6rem)] font-bold leading-[0.92] tracking-[-0.055em] text-text-primary"
          >
            Products, not <span className="font-serif-accent text-text-secondary">just</span>{' '}
            screens.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-text-secondary">
          Each project shows the problem, the product and my part in it. AI work first, then the
          product design it grew from.
        </p>
      </div>

      <div ref={ref} className="relative">
        {featuredProjects.map((project, i) => (
          <Scene
            key={project.id}
            project={project}
            index={i}
            total={featuredProjects.length}
            progress={scrollYProgress}
            stacked={stacked}
          />
        ))}
      </div>
    </section>
  );
}

function Scene({ project, index, total, progress, stacked }) {
  // Scroll offsets must stay inside [0, 1] (they can be handed to the
  // browser's native scroll timeline), so the last scene is clamped.
  const span = total - 1;
  const coverStart = Math.min(index / span, 0.999);
  const coverEnd = Math.min((index + 1) / span, 1);
  const isLast = index === total - 1;

  // Receding as the next scene covers this one.
  const scale = useTransform(progress, [coverStart, coverEnd], [1, isLast ? 1 : 0.9]);
  const veil = useTransform(progress, [coverStart, coverEnd], [0, isLast ? 0 : 0.7]);
  // Image drifts against the scroll for depth.
  const imageY = useTransform(
    progress,
    [Math.max(0, (index - 1) / span), Math.min(1, coverEnd)],
    ['7%', '-7%'],
  );

  const reveal = {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '0px 0px -15% 0px' },
  };

  const cta = project.href ? (
    <Magnetic strength={0.2}>
      <Link
        to={project.href}
        className="group inline-flex items-center gap-3 border border-line-strong px-5 py-3 text-sm font-medium text-text-primary transition-colors hover:border-transparent hover:bg-signal hover:text-paper-ink"
      >
        {project.hrefLabel === 'Lab notes' ? 'Read the lab notes' : 'Read the case study'}
        <ArrowUpRight
          size={15}
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </Link>
    </Magnetic>
  ) : (
    <p className="inline-flex items-center gap-3 border border-dashed border-line-strong px-5 py-3 text-sm text-text-tertiary">
      Case study in progress
    </p>
  );

  return (
    <article
      className={`relative ${stacked ? 'sticky top-0 h-[100svh] min-h-[640px]' : ''}`}
      style={{ zIndex: index + 1 }}
      aria-labelledby={`scene-${project.id}`}
    >
      <motion.div
        className="relative h-full origin-top overflow-hidden border-t border-line bg-bg-primary"
        style={stacked ? { scale } : undefined}
      >
        <div className="site-shell grid h-full grid-cols-1 gap-10 py-14 md:grid-cols-12 md:items-center md:gap-10 md:py-20">
          {/* Copy */}
          <div className="order-2 md:order-1 md:col-span-5">
            <motion.div
              {...reveal}
              transition={{ duration: 0.9, ease: EASE_OUT }}
              className="flex flex-wrap items-center gap-x-4 gap-y-2"
            >
              <span className="font-mono text-[11px] text-signal">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
              <span className="studio-label">{project.category}</span>
              <StatusTag project={project} />
            </motion.div>

            <h3
              id={`scene-${project.id}`}
              className="mt-6 overflow-hidden font-display text-[clamp(3rem,6.6vw,6.8rem)] font-bold leading-[0.9] tracking-[-0.06em] text-text-primary"
              aria-label={project.title}
            >
              {/* One masked reveal per title keeps the motion-node count low. */}
              <motion.span
                aria-hidden="true"
                className="inline-block"
                initial={{ y: '105%', rotate: 3 }}
                whileInView={{ y: '0%', rotate: 0 }}
                viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                transition={{ duration: 1.1, ease: EASE_OUT }}
              >
                {project.title}
              </motion.span>
            </h3>

            <motion.p
              {...reveal}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 }}
              className="mt-6 max-w-md text-[15px] leading-relaxed text-text-secondary md:text-base"
            >
              {project.description}
            </motion.p>

            <motion.dl
              {...reveal}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.25 }}
              className="mt-8 grid grid-cols-1 gap-5 border-t border-line pt-6 sm:grid-cols-2"
            >
              <div>
                <dt className="studio-label">My contribution</dt>
                <dd className="mt-1.5 text-sm text-text-primary">{project.contribution}</dd>
              </div>
              {project.stack.length ? (
                <div>
                  <dt className="studio-label">{project.stackLabel}</dt>
                  <dd className="mt-1.5 text-sm text-text-primary">{project.stack.join(', ')}</dd>
                </div>
              ) : (
                <div>
                  <dt className="studio-label">Stage</dt>
                  <dd className="mt-1.5 text-sm text-text-primary">In active development</dd>
                </div>
              )}
            </motion.dl>

            <motion.div
              {...reveal}
              transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.35 }}
              className="mt-8"
            >
              {cta}
            </motion.div>
          </div>

          {/* Visual: a colour field in the project's own tone, screen floating on it */}
          <div className="order-1 md:order-2 md:col-span-7">
            <SceneVisual project={project} imageY={stacked ? imageY : undefined} />
          </div>
        </div>

        {stacked ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black"
            style={{ opacity: veil }}
          />
        ) : null}
      </motion.div>
    </article>
  );
}

function SceneVisual({ project, imageY }) {
  const reduce = useReducedMotion();
  const [w, h] = project.ratio.split('/').map((n) => parseFloat(n));
  // Fit the screen inside the field whatever its shape: 84% wide, or 80% of
  // the field's height for tall and square screens.
  const width = `min(84%, calc(var(--field-h) * 0.8 * ${(w / h).toFixed(3)}))`;
  const inner = (
    <motion.div
      className="scene-media relative mx-auto overflow-hidden shadow-[0_50px_90px_-40px_rgba(0,0,0,0.85)]"
      style={{ aspectRatio: project.ratio, width, y: imageY }}
    >
      <ProjectVisual project={project} />
    </motion.div>
  );

  const body = project.href ? (
    <Link
      to={project.href}
      data-cursor={project.hrefLabel}
      tabIndex={-1}
      aria-hidden="true"
      className="block"
    >
      {inner}
    </Link>
  ) : (
    inner
  );

  return (
    <motion.div
      className="scene-field flex h-[var(--field-h)] items-center justify-center [--field-h:min(56svh,400px)] md:[--field-h:min(68svh,620px)]"
      style={{ backgroundColor: project.tint }}
      initial={reduce ? false : { clipPath: 'inset(18% 12% 18% 12%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.3, ease: EASE_OUT }}
    >
      <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-[0.14em] text-black/55">
        {project.title}
      </span>
      <span className="absolute bottom-4 right-4 font-mono text-[10px] uppercase tracking-[0.14em] text-black/55">
        {project.status}
      </span>
      {body}
    </motion.div>
  );
}
