// Shared easing and timing so every animation on the site feels related.
export const EASE_OUT = [0.16, 1, 0.3, 1]; // long, soft landing
export const EASE_IN_OUT = [0.65, 0, 0.35, 1]; // cinematic moves
export const EASE_SNAP = [0.22, 1, 0.36, 1];

export const SPRING_SOFT = { type: 'spring', stiffness: 120, damping: 20, mass: 0.6 };
export const SPRING_LAYOUT = { type: 'spring', stiffness: 70, damping: 18, mass: 0.9 };
export const SPRING_CURSOR = { stiffness: 380, damping: 32, mass: 0.4 };

// Gallery <-> index travel. Long enough to read as a move, short enough not to wait on.
export const TRAVEL = { duration: 0.95, ease: EASE_IN_OUT };

export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE_OUT } },
};
