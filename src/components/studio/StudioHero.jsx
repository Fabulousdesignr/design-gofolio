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
import GitHubMark from './GitHubMark';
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
      className="relative overflow-hidden pt-16 md:pt-20 lg:h-[100svh] lg:min-h-[700px] lg:pt-0"
    >
      {/* Gallery stage: a fixed-height collage on mobile, the full viewport on desktop. */}
      <motion.div
        className="relative h-[52svh] min-h-[360px] md:mx-auto md:h-[50svh] md:max-w-[680px] lg:absolute lg:inset-0 lg:mx-0 lg:h-auto lg:max-w-none"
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
        className="pointer-events-none relative z-40 lg:absolute lg:inset-0 lg:flex lg:flex-col"
        initial={false}
        animate={{ opacity: open ? 0 : 1 }}
        transition={{ duration: open ? 0.3 : 0.6, delay: open ? 0 : 0.55 }}
      >
        {/* Centred at eye level: the space between the navbar and the meta row. */}
        <div className="site-shell flex flex-col items-center pb-10 pt-8 text-center lg:flex-1 lg:justify-center lg:pb-[4vh] lg:pt-[12vh]">
          <motion.p
            className="studio-label flex flex-col items-center justify-center gap-x-3 gap-y-1.5 md:flex-row"
            {...rise(0.15)}
          >
            <span className="text-text-primary">{site.name}</span>
            <span aria-hidden="true" className="hidden md:inline">
              /
            </span>
            <span>Product designer &amp; AI product engineer</span>
          </motion.p>

          <h1 className="mt-5 max-w-[12ch] font-display text-[clamp(2.7rem,6.4vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.055em] text-text-primary lg:text-[clamp(2.7rem,min(5.2vw,8.4vh),6rem)]">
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

          <div className="mt-6 flex flex-col items-center gap-7">
            <motion.p
              className="max-w-[28rem] text-[15px] leading-relaxed text-text-secondary md:text-base"
              {...rise(0.7)}
            >
              I combine product thinking, design, and emerging AI technologies to turn complex
              problems into useful digital experiences.
            </motion.p>

            <motion.div
              className="pointer-events-auto flex flex-wrap items-center justify-center gap-3"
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
              <Magnetic strength={0.22}>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-line-strong bg-bg-primary/40 px-5 py-3.5 text-sm font-medium text-text-primary backdrop-blur-sm transition-colors hover:border-text-primary"
                >
                  <GitHubMark size={16} />
                  View my GitHub
                </a>
              </Magnetic>
            </motion.div>

            {/* Desktop hint, directly under the actions. */}
            <motion.span
              className="studio-label hidden lg:block"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={done ? { opacity: 1 } : undefined}
              transition={{ delay: 1.4, duration: 0.8 }}
            >
              Or click either project to see all four
            </motion.span>
          </div>
        </div>

        {/* Meta row: availability, location and profiles along the bottom edge. */}
        <div className="site-shell w-full pb-12 lg:pb-[5vh]">
          <motion.div
            className="pointer-events-auto flex flex-col items-center gap-4 border-t border-line pt-5 text-[13px] md:flex-row md:justify-between"
            {...rise(1)}
          >
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-text-secondary">
              <span className="inline-flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-signal"
                  aria-hidden="true"
                />
                Available for remote opportunities
              </span>
              <span className="text-text-tertiary">Lagos, Nigeria</span>
            </div>
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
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

    </section>
  );
}
