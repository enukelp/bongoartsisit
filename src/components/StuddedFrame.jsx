import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_WIPE } from '../motionTokens';

function buildPerimeterStuds(cols, rows, edgeInsetPct) {
  const min = edgeInsetPct;
  const max = 100 - edgeInsetPct;
  const studs = [];

  for (let i = 0; i < cols; i += 1) {
    const x = min + ((max - min) * i) / (cols - 1);
    studs.push({ x, y: min });
  }
  for (let i = 1; i < rows; i += 1) {
    const y = min + ((max - min) * i) / (rows - 1);
    studs.push({ x: max, y });
  }
  for (let i = cols - 2; i >= 0; i -= 1) {
    const x = min + ((max - min) * i) / (cols - 1);
    studs.push({ x, y: max });
  }
  for (let i = rows - 2; i >= 1; i -= 1) {
    const y = min + ((max - min) * i) / (rows - 1);
    studs.push({ x: min, y });
  }

  return studs;
}

export function StuddedFrame({
  children,
  size = 'sm',
  hovered = false,
  immediate = false,
  ready = true,
  className = '',
}) {
  const shouldReduceMotion = useReducedMotion();
  const [hammered, setHammered] = useState(shouldReduceMotion);

  const isLarge = size === 'lg';
  const cols = isLarge ? 8 : 6;
  const rows = isLarge ? 10 : 7;
  const insetPct = isLarge ? 2.4 : 3.2;
  const studSizePx = isLarge ? 8 : 6;

  const studs = useMemo(
    () => buildPerimeterStuds(cols, rows, insetPct),
    [cols, rows, insetPct]
  );

  const studSpan = studs.length * 0.022;
  const imageDelay = shouldReduceMotion ? 0 : Math.min(studSpan * 0.45, 0.28);
  const ringDelay = shouldReduceMotion ? 0 : imageDelay + 0.42;

  const triggerProps = immediate
    ? {
        initial: 'hidden',
        animate: ready ? 'visible' : 'hidden',
        onAnimationComplete: (def) => {
          if (def === 'visible') setHammered(true);
        },
      }
    : {
        initial: 'hidden',
        whileInView: 'visible',
        viewport: { once: true, amount: 0.15 },
        onViewportEnter: () => setHammered(true),
      };

  const framePadding = isLarge ? 'p-5 sm:p-6' : 'p-3.5 sm:p-4';

  return (
    <motion.div
      {...triggerProps}
      className={`studded-frame ${framePadding} ${className}`}
    >
      {/* Sole allowed shadow: 1px line-colour ring snaps on last */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 studded-frame-ring"
        variants={
          shouldReduceMotion
            ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
            : {
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { duration: 0.16, delay: ringDelay, ease: EASE_WIPE },
                },
              }
        }
      />

      {/* Perimeter Chandi silver studs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {studs.map((pos, idx) => {
          const isRippling = hovered && hammered && !shouldReduceMotion;
          return (
            <motion.span
              key={idx}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                width: `${studSizePx}px`,
                height: `${studSizePx}px`,
                marginLeft: `-${studSizePx / 2}px`,
                marginTop: `-${studSizePx / 2}px`,
              }}
              className="absolute block will-change-transform"
              variants={
                shouldReduceMotion
                  ? { hidden: { opacity: 1, scale: 1 }, visible: { opacity: 1, scale: 1 } }
                  : {
                      hidden: { opacity: 0, scale: 1.6 },
                      visible: {
                        opacity: 1,
                        scale: 1,
                        transition: {
                          duration: 0.16,
                          delay: idx * 0.022,
                          ease: EASE_WIPE,
                        },
                      },
                    }
              }
            >
              <motion.span
                className="block h-full w-full will-change-transform"
                animate={
                  isRippling
                    ? {
                        scale: [1, 1.38, 1],
                        transition: {
                          duration: 0.2,
                          delay: idx * 0.012,
                          ease: EASE_WIPE,
                        },
                      }
                    : { scale: 1 }
                }
              >
                <svg
                  viewBox="0 0 10 10"
                  className="block h-full w-full text-stud"
                  aria-hidden="true"
                >
                  <circle cx="5" cy="5" r="5" fill="currentColor" />
                </svg>
              </motion.span>
            </motion.span>
          );
        })}
      </div>

      {/* Inner 4:5 slot wipes left to right */}
      <motion.div
        className="relative overflow-hidden will-change-[clip-path]"
        variants={
          shouldReduceMotion
            ? {
                hidden: { clipPath: 'inset(0 0% 0 0)' },
                visible: { clipPath: 'inset(0 0% 0 0)' },
              }
            : {
                hidden: { clipPath: 'inset(0 100% 0 0)' },
                visible: {
                  clipPath: 'inset(0 0% 0 0)',
                  transition: {
                    duration: 0.6,
                    delay: imageDelay,
                    ease: EASE_WIPE,
                  },
                },
              }
        }
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
