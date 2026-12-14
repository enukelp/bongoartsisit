import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { processSteps } from '../data/products';
import { EASE_ENTRANCE, EASE_WIPE } from '../motionTokens';
import { Placeholder } from './Placeholder';
import { SplitMaskHeading } from './SplitMaskHeading';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function ProcessSection() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [entered, setEntered] = useState(false);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      const stageEl = stageRef.current;
      const trackEl = trackRef.current;
      if (!sectionEl || !stageEl || !trackEl) return undefined;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const getDistance = () =>
          Math.max(0, trackEl.scrollWidth - stageEl.clientWidth);

        const enterTrigger = ScrollTrigger.create({
          trigger: sectionEl,
          start: 'top 80%',
          onEnter: () => setEntered(true),
          onEnterBack: () => setEntered(true),
        });

        const tween = gsap.to(trackEl, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: () => `+=${Math.max(900, getDistance() + 320)}`,
            pin: true,
            scrub: 0.55,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setEntered(true);
              const idx = Math.min(
                processSteps.length - 1,
                Math.floor(self.progress * processSteps.length)
              );
              setActiveStep(idx);
            },
          },
        });

        return () => {
          enterTrigger.kill();
          tween.kill();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative z-10 bg-page border-b border-hairline overflow-hidden"
    >
      <div
        ref={stageRef}
        className="mx-auto max-w-site px-5 md:px-10 py-16 md:py-24"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10 md:mb-12">
          <div>
            <span className="block font-sans text-small text-muted mb-3">
              [D] Workshop sequence
            </span>
            <SplitMaskHeading
              as="h2"
              id="process-heading"
              className="font-display text-section text-text"
            >
              Sketch, cut, paint, stud
            </SplitMaskHeading>
          </div>

          <div
            aria-live="polite"
            className="hidden lg:flex items-baseline gap-2 font-display text-[1.5rem] text-text tabular-nums"
          >
            <span className="text-accent">
              {String(activeStep + 1).padStart(2, '0')}
            </span>
            <span className="text-muted text-small font-sans">/ 04</span>
          </div>
        </div>

        {/* Desktop horizontal track (pinned by ScrollTrigger) */}
        <div className="hidden lg:block overflow-hidden">
          <div ref={trackRef} className="flex gap-8 w-max will-change-transform">
            {processSteps.map((step, idx) => (
              <article
                key={step.step}
                className="w-[340px] xl:w-[370px] shrink-0 border-t border-hairline pt-5 flex flex-col gap-4"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-sans text-small text-muted">
                    [{step.step}]
                  </span>
                  <h3 className="font-display text-[1.45rem] text-text">
                    {step.title}
                  </h3>
                </div>

                {/* Plain workshop photo/placeholder wipes in cleanly as step nears stage */}
                <motion.div
                  initial={false}
                  animate={{
                    clipPath:
                      shouldReduceMotion || (entered && idx <= Math.max(1, activeStep + 1))
                        ? 'inset(0 0% 0 0)'
                        : 'inset(0 100% 0 0)',
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.6,
                    delay: shouldReduceMotion ? 0 : idx < 2 ? idx * 0.08 : 0,
                    ease: EASE_WIPE,
                  }}
                  className="will-change-[clip-path]"
                >
                  <Placeholder
                    src={step.image}
                    alt={step.alt}
                    imgWidth={step.imgWidth}
                    imgHeight={step.imgHeight}
                    caption={step.caption}
                    frameMode={false}
                    spiralSize={36}
                  />
                </motion.div>

                <p className="font-sans text-small text-muted max-w-[36ch]">
                  {step.copy}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile / tablet stacked sequence (no pinning) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 lg:hidden">
          {processSteps.map((step, idx) => (
            <motion.article
              key={step.step}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: shouldReduceMotion ? 0 : idx * 0.06,
                ease: EASE_ENTRANCE,
              }}
              className="border-t border-hairline pt-5 flex flex-col gap-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-sans text-small text-muted">
                  [{step.step}]
                </span>
                <h3 className="font-display text-[1.35rem] text-text">
                  {step.title}
                </h3>
              </div>

              <Placeholder
                src={step.image}
                alt={step.alt}
                imgWidth={step.imgWidth}
                imgHeight={step.imgHeight}
                caption={step.caption}
                frameMode={false}
                spiralSize={34}
              />

              <p className="font-sans text-small text-muted">{step.copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
