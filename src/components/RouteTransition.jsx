import { motion, useReducedMotion } from 'motion/react';
import { EASE_WIPE } from '../motionTokens';

const SWEEP_STUDS = Array.from({ length: 14 }, (_, i) => i);

/**
 * Route transition overlay:
 * A vertical row of Chandi studs sweeps left-to-right across the viewport while the new
 * view wipes in behind it, then clears. Instantaneous under prefers-reduced-motion.
 */
export function RouteTransition({ active }) {
  const shouldReduceMotion = useReducedMotion();

  if (!active || shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[80] pointer-events-none overflow-hidden"
    >
      {/* Hard-edged surface wipe trailing behind the sweeping studs */}
      <motion.div
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{
          clipPath: [
            'inset(0 100% 0 0)',
            'inset(0 0% 0 0)',
            'inset(0 0% 0 100%)',
          ],
        }}
        transition={{
          duration: 0.72,
          times: [0, 0.48, 1],
          ease: EASE_WIPE,
        }}
        className="absolute inset-0 bg-surface will-change-[clip-path]"
      />

      {/* Sweeping vertical column of Chandi studs */}
      <motion.div
        initial={{ x: '-6vw' }}
        animate={{ x: '106vw' }}
        transition={{ duration: 0.68, ease: EASE_WIPE }}
        className="absolute top-0 bottom-0 left-0 w-10 flex flex-col items-center justify-around py-4 will-change-transform"
      >
        {SWEEP_STUDS.map((idx) => (
          <svg
            key={idx}
            width="12"
            height="12"
            viewBox="0 0 12 12"
            className="text-stud"
          >
            <circle cx="6" cy="6" r="5" fill="currentColor" />
            <circle cx="6" cy="6" r="1.5" fill="var(--color-page)" opacity="0.5" />
          </svg>
        ))}
      </motion.div>
    </div>
  );
}
