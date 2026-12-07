import { useEffect } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from 'motion/react';
import { useIntro } from '../../context/IntroContext';
import { EASE_IN_OUT, EASE_OUT } from '../../lib/motion';

const NAME = 'Godwin Okechukwu';

// First-visit curtain: the name rises, a counter runs, and the curtain lifts
// straight into the hero entrance. About 1.6s, once per session, never with
// reduced motion.
export default function Intro() {
  const { play, done } = useIntro();
  if (!play) return null;
  return <AnimatePresence>{!done ? <Curtain key="intro" /> : null}</AnimatePresence>;
}

function Curtain() {
  const { finish } = useIntro();
  const count = useMotionValue(0);
  const label = useTransform(count, (v) => String(Math.round(v)).padStart(3, '0'));
  const progress = useTransform(count, [0, 100], [0, 1]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    const controls = animate(count, 100, {
      duration: 1.25,
      delay: 0.2,
      ease: EASE_IN_OUT,
      onComplete: finish,
    });
    return () => {
      controls.stop();
      root.style.overflow = '';
    };
  }, [count, finish]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#060607] p-6 text-text-primary md:p-10"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
      transition={{ duration: 0.95, ease: EASE_IN_OUT }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <span className="studio-label">Portfolio / 2026</span>
        <span className="studio-label">Lagos, Nigeria</span>
      </div>

      <div className="-my-[0.2em] overflow-hidden py-[0.2em]">
        <motion.p
          className="font-display text-[13vw] font-bold leading-[0.88] tracking-[-0.06em] md:text-[9.5vw]"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.035 } } }}
        >
          {NAME.split('').map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              variants={{
                hidden: { y: '140%' },
                show: { y: '0%', transition: { duration: 0.9, ease: EASE_OUT } },
              }}
            >
              {ch === ' ' ? ' ' : ch}
            </motion.span>
          ))}
        </motion.p>
      </div>

      <div>
        <div className="flex items-end justify-between">
          <span className="studio-label">
            Design{' '}
            <span className="font-serif-accent normal-case tracking-normal text-text-secondary">
              &amp;
            </span>{' '}
            build with AI
          </span>
          <motion.span className="font-mono text-sm tabular-nums text-signal">{label}</motion.span>
        </div>
        <div className="mt-4 h-px w-full bg-line">
          <motion.div className="h-px origin-left bg-signal" style={{ scaleX: progress }} />
        </div>
      </div>
    </motion.div>
  );
}
