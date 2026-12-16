import { motion } from 'motion/react';
import { EASE_OUT } from '../../lib/motion';

// Masked word-by-word reveal. Screen readers get the plain text once.
// `play` controls timing (e.g. wait for the intro); without it the words
// reveal when scrolled into view.
export default function SplitWords({
  text,
  as: Tag = 'span',
  className = '',
  wordClassName = '',
  play,
  delay = 0,
  stagger = 0.06,
  render,
}) {
  const words = text.split(' ');
  const controlled = typeof play === 'boolean';

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  // Each word's mask extends past the tight line box so ascenders and
  // descenders (g, y, p) are never clipped; negative margins keep the line
  // spacing unchanged. Hidden words start far enough down to clear it.
  // The mask extends sideways too: with tight tracking, letters like "s" and
  // "f" reach past their box. The side padding is cancelled by margins, so
  // word spacing is exactly as before.
  const word = {
    hidden: { y: '140%', rotate: 4 },
    show: { y: '0%', rotate: 0, transition: { duration: 1.05, ease: EASE_OUT } },
  };

  const MotionTag = motion[Tag] ?? motion.span;

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      {...(controlled
        ? { animate: play ? 'show' : 'hidden' }
        : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } })}
    >
      {/* Screen readers get the sentence once, as real text (an aria-label on a
          plain span is ignored by some readers); the animated words are hidden. */}
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          aria-hidden="true"
          className="-mb-[0.26em] -ml-[0.12em] -mt-[0.18em] inline-block overflow-hidden pb-[0.26em] pl-[0.12em] pr-[0.12em] pt-[0.18em] align-bottom"
          style={{ marginRight: i < words.length - 1 ? '0.12em' : '-0.12em' }}
        >
          <motion.span
            variants={word}
            className={`inline-block origin-bottom-left ${wordClassName}`}
          >
            {render ? render(w, i) : w}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
