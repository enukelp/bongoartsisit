import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { EASE_ENTRANCE, EASE_WIPE } from '../motionTokens';

// Clean hand-drawn 2.25-turn spiral path inside a 48x48 viewBox
const SPIRAL_PATH =
  'M24 24 C24 21.5, 26.8 21.5, 27 24 C27.2 27.5, 22.8 28.5, 20.5 26 C17.8 23, 19.5 17.5, 24 16.8 C29.8 16, 33 21.5, 31.8 27 C30.4 33.4, 22.8 35.8, 17.4 32 C11.4 27.8, 11.8 18, 18.2 12.8 C25.6 6.8, 36.8 10.6, 39.5 20';

export function Spiral({
  size = 32,
  className = '',
  animate = false,
  delay = 0,
  duration = 0.75,
}) {
  const shouldReduceMotion = useReducedMotion();
  const shouldAnimate = animate && !shouldReduceMotion;

  if (!shouldAnimate) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d={SPIRAL_PATH}
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.path
        d={SPIRAL_PATH}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        variants={{
          hidden: { pathLength: 0, opacity: 0.4 },
          visible: {
            pathLength: 1,
            opacity: 1,
            transition: {
              pathLength: { duration, delay, ease: EASE_WIPE },
              opacity: { duration: 0.15, delay },
            },
          },
        }}
      />
    </motion.svg>
  );
}

export function SpiralDivider({ className = '', maxWidthClass = 'w-full' }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`flex items-center gap-4 text-line ${maxWidthClass} ${className}`}
      aria-hidden="true"
    >
      <motion.span
        className="h-px flex-1 bg-line origin-right"
        initial={shouldReduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.65, ease: EASE_WIPE }}
      />
      <Spiral size={30} animate />
      <motion.span
        className="h-px flex-1 bg-line origin-left"
        initial={shouldReduceMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.65, ease: EASE_WIPE }}
      />
    </div>
  );
}

export function DrawnHairline({ className = '', delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div aria-hidden="true" className={`h-px w-full bg-hairline ${className}`} />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      className={`h-px w-full bg-hairline origin-left ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.65, delay, ease: EASE_WIPE }}
    />
  );
}

export function Stud({ size = 10, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      aria-hidden="true"
      className={`inline-block shrink-0 text-stud ${className}`}
    >
      <circle cx="6" cy="6" r="5" fill="currentColor" />
      <circle cx="6" cy="6" r="1.5" fill="var(--color-page)" opacity="0.45" />
    </svg>
  );
}

export function ScrollLeaf({ size = 36, className = '' }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
        className={`text-line ${className}`}
      >
        <path
          d="M8 38 C14 26, 22 16, 38 10 C35 24, 26 34, 8 38 Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="miter"
        />
        <path
          d="M8 38 C18 28, 26 20, 38 10"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M19 29 C16 24, 14 21, 16 17"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M27 21 C31 23, 33 26, 31 30"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    );
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`text-line ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.path
        d="M8 38 C14 26, 22 16, 38 10 C35 24, 26 34, 8 38 Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="miter"
        variants={{
          hidden: { pathLength: 0 },
          visible: {
            pathLength: 1,
            transition: { duration: 0.75, ease: EASE_WIPE },
          },
        }}
      />
      <motion.path
        d="M8 38 C18 28, 26 20, 38 10"
        stroke="currentColor"
        strokeWidth="1.5"
        variants={{
          hidden: { pathLength: 0 },
          visible: {
            pathLength: 1,
            transition: { duration: 0.55, delay: 0.18, ease: EASE_WIPE },
          },
        }}
      />
      <motion.path
        d="M19 29 C16 24, 14 21, 16 17"
        stroke="currentColor"
        strokeWidth="1.5"
        variants={{
          hidden: { pathLength: 0 },
          visible: {
            pathLength: 1,
            transition: { duration: 0.4, delay: 0.3, ease: EASE_WIPE },
          },
        }}
      />
      <motion.path
        d="M27 21 C31 23, 33 26, 31 30"
        stroke="currentColor"
        strokeWidth="1.5"
        variants={{
          hidden: { pathLength: 0 },
          visible: {
            pathLength: 1,
            transition: { duration: 0.4, delay: 0.4, ease: EASE_WIPE },
          },
        }}
      />
    </motion.svg>
  );
}

const TEARDROP_COUNT = 22;
const TEARDROP_INDICES = Array.from({ length: TEARDROP_COUNT }, (_, i) => i);

export function TeardropStrip({ className = '' }) {
  const stripRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stripRef,
    offset: ['start end', 'end start'],
  });

  const driftX = useTransform(scrollYProgress, [0, 1], [0, -48]);

  return (
    <div
      ref={stripRef}
      aria-hidden="true"
      className={`border-y border-hairline py-3.5 overflow-hidden select-none ${className}`}
    >
      <div className="mx-auto max-w-site px-5 md:px-10 overflow-hidden">
        <motion.div
          style={shouldReduceMotion ? undefined : { x: driftX }}
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="flex items-center justify-between gap-6 w-[106%] will-change-transform"
        >
          {TEARDROP_INDICES.map((index) => (
            <motion.svg
              key={index}
              width="14"
              height="20"
              viewBox="0 0 14 20"
              fill="none"
              className="shrink-0 text-line"
              variants={
                shouldReduceMotion
                  ? undefined
                  : {
                      hidden: { opacity: 0, y: 6 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.45,
                          delay: index * 0.02,
                          ease: EASE_ENTRANCE,
                        },
                      },
                    }
              }
            >
              <path
                d="M7 1.5 C7 1.5, 12.5 8.5, 12.5 13 C12.5 16.2, 10 18.5, 7 18.5 C4 18.5, 1.5 16.2, 1.5 13 C1.5 8.5, 7 1.5, 7 1.5 Z"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <circle cx="7" cy="13.2" r="1.4" fill="currentColor" />
            </motion.svg>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
