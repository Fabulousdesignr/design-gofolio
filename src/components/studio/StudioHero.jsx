import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, LayoutGrid } from 'lucide-react';
import { useRef } from 'react';
import { site } from '../../data/site';
import { featuredProjects } from '../../data/featured';
import { useContactModal } from '../../context/ContactModalContext';
import { useIntro } from '../../context/IntroContext';
import { FINE_POINTER, GALLERY_WIDE, useMediaQuery } from '../../hooks/useMediaQuery';
import { EASE_OUT } from '../../lib/motion';
import FloatingGallery from './FloatingGallery';
import Magnetic from './Magnetic';
import SplitWords from './SplitWords';

const PROFILES = [
  { label: 'LinkedIn', href: site.links.linkedin },
  { label: 'GitHub', href: site.links.github },
  { label: 'Dribbble', href: site.links.dribbble },
  { label: 'Behance', href: site.links.behance },
];

export default function StudioHero({ open, onOpen }) {
  const { done } = useIntro();
  const desktop = useMediaQuery(GALLERY_WIDE);
  const fine = useMediaQuery(FINE_POINTER);
  const reduce = useReducedMotion();
  const { openModal } = useContactModal();
  const ref = useRef(null);

  // As the hero scrolls away the gallery recedes, handing over to the scenes.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const stageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const rise = (delay) => ({
    initial: { opacity: 0, y: 18 },
    animate: done ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, ease: EASE_OUT, delay },
  });

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="relative overflow-hidden lg:h-[100svh] lg:min-h-[700px]"
    >
      {/* Gallery stage: a fixed-height collage on mobile, the full viewport on desktop. */}
      <motion.div
        className="relative h-[64svh] min-h-[430px] md:mx-auto md:h-[58svh] md:max-w-[680px] lg:absolute lg:inset-0 lg:mx-0 lg:h-auto lg:max-w-none"
        style={desktop && !reduce ? { scale: stageScale, opacity: stageOpacity } : undefined}
      >
        <FloatingGallery
          open={open}
          onOpen={onOpen}
          ready={done}
          desktop={desktop}
          parallax={desktop && fine && !reduce}
        />
      </motion.div>

      {/* The copy steps back while the cards travel into the index, and returns after. */}
      <motion.div
        className="pointer-events-none relative z-40 lg:absolute lg:inset-x-0 lg:bottom-0"
        initial={false}
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: open ? 0.3 : 0.6, delay: open ? 0 : 0.55 }}
      >
        <div className="site-shell pb-12 lg:pb-[6vh]">
          <motion.p
            className="studio-label flex flex-wrap items-center gap-x-3 gap-y-1"
            {...rise(0.15)}
          >
            <span className="text-text-primary">{site.name}</span>
            <span aria-hidden="true">/</span>
            <span>Product designer &amp; AI product engineer</span>
          </motion.p>

          <h1 className="mt-5 max-w-[13ch] font-display text-[clamp(2.7rem,5.4vw,6rem)] lg:text-[clamp(2.7rem,min(5.4vw,8.6vh),6rem)] font-bold leading-[0.93] tracking-[-0.055em] text-text-primary md:max-w-[11.5ch]">
            <SplitWords
              text="I design and build AI-powered products."
              play={done}
              delay={0.25}
              render={(word) =>
                word === 'AI-powered' ? (
                  <span className="font-serif-accent pr-[0.04em] text-signal">{word}</span>
                ) : (
                  word
                )
              }
            />
          </h1>

          <div className="mt-7 grid gap-8 md:grid-cols-[minmax(0,26rem)_auto] md:items-end md:gap-12">
            <motion.p
              className="text-[15px] leading-relaxed text-text-secondary md:text-base"
              {...rise(0.7)}
            >
              I combine product thinking, design, and emerging AI technologies to turn complex
              problems into useful digital experiences.
            </motion.p>

            <motion.div
              className="pointer-events-auto flex flex-wrap items-center gap-3"
              {...rise(0.85)}
            >
              <Magnetic>
                <button
                  type="button"
                  onClick={(event) => onOpen(null, { x: event.clientX, y: event.clientY })}
                  className="group inline-flex items-center gap-3 bg-signal py-3.5 pl-5 pr-4 text-sm font-semibold text-paper-ink transition-colors hover:bg-paper"
                >
                  <LayoutGrid
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-500 group-hover:rotate-90"
                  />
                  Explore projects
                  <span className="border-l border-paper-ink/25 pl-3 font-mono text-[10px] font-medium">
                    {String(featuredProjects.length).padStart(2, '0')}
                  </span>
                </button>
              </Magnetic>
              <Magnetic strength={0.22}>
                <button
                  type="button"
                  onClick={openModal}
                  className="inline-flex items-center gap-2 border border-line-strong bg-bg-primary/40 px-5 py-3.5 text-sm font-medium text-text-primary backdrop-blur-sm transition-colors hover:border-signal-border hover:text-signal"
                >
                  Start a conversation
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            className="pointer-events-auto mt-9 flex flex-col gap-4 border-t border-line pt-5 text-[13px] md:flex-row md:items-center md:justify-between"
            {...rise(1)}
          >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-text-secondary">
              <span className="inline-flex items-center gap-2">
                <span
                  className="studio-pulse h-1.5 w-1.5 rounded-full bg-signal"
                  aria-hidden="true"
                />
                Available for remote opportunities
              </span>
              <span className="text-text-tertiary">Lagos, Nigeria</span>
            </div>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {PROFILES.map((p) => (
                <li key={p.label}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-text-secondary transition-colors hover:text-text-primary"
                  >
                    {p.label}
                    <ArrowUpRight
                      size={12}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* Desktop hint + scroll cue, bottom right */}
      <motion.div
        className="pointer-events-none absolute bottom-[6vh] right-[4vw] z-30 hidden flex-col items-end gap-4 lg:flex"
        initial={{ opacity: 0 }}
        animate={done ? { opacity: open ? 0 : 1 } : undefined}
        transition={{ delay: done && !open ? 1.4 : 0, duration: 0.8 }}
        aria-hidden="true"
      >
        <span className="studio-label">Click any card to reorganise</span>
        <span className="studio-scroll-cue" />
      </motion.div>
    </section>
  );
}
