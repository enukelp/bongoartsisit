import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { heroProduct } from '../data/products';
import { EASE_ENTRANCE, EASE_WIPE } from '../motionTokens';
import { StuddedFrame } from './StuddedFrame';
import { Placeholder } from './Placeholder';
import { SplitMaskHeading } from './SplitMaskHeading';
import { TextRollLink } from './TextRollLink';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ROTATING_QUESTIONS = [
  'Who wears it?',
  'What is it made of?',
  'How long did it take?',
];

export function Hero({ curtainDone, onAnchorClick }) {
  const heroRef = useRef(null);
  const innerStageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const [qIndex, setQIndex] = useState(0);
  const [tabHidden, setTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [activeViewId, setActiveViewId] = useState('back');

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // 8-12% vertical range inside fixed frame
  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '7%']);

  // Track visibility so rotating question & scroll cue pause when tab is hidden
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Rotate blunt questions every 3.5s
  useEffect(() => {
    if (shouldReduceMotion || tabHidden) return undefined;
    const id = window.setInterval(() => {
      setQIndex((prev) => (prev + 1) % ROTATING_QUESTIONS.length);
    }, 3500);
    return () => window.clearInterval(id);
  }, [shouldReduceMotion, tabHidden]);

  // Escape closes any active hotspot note
  useEffect(() => {
    if (!activeHotspot) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveHotspot(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeHotspot]);

  // Desktop pinned hero-to-next scale-down & dim overlap transition
  useGSAP(
    () => {
      const stageEl = innerStageRef.current;
      const sectionEl = heroRef.current;
      if (!stageEl || !sectionEl) return undefined;

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const tween = gsap.to(stageEl, {
          scale: 0.95,
          opacity: 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
        return () => tween.kill();
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  const activeNote = heroProduct.hotspots.find((h) => h.id === activeHotspot);
  const currentView =
    heroProduct.views.find((v) => v.id === activeViewId) || heroProduct.views[0];

  return (
    <section
      id="top"
      ref={heroRef}
      aria-labelledby="hero-heading"
      className="relative min-h-screen pt-24 pb-14 md:pt-28 md:pb-20 flex items-center bg-page"
    >
      <div
        ref={innerStageRef}
        className="mx-auto max-w-site w-full px-5 md:px-10 will-change-transform"
      >
        {/* Top bar: bracketed marker + square tag link */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 md:mb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-sans text-small text-muted">[A]</span>
            <a
              href="#pieces"
              onClick={(e) => onAnchorClick(e, '#pieces')}
              className="border border-line px-2.5 py-0.5 font-sans text-small text-text hover:bg-accent hover:text-on-accent hover:border-accent transition-colors duration-200"
            >
              New piece, Theyyam jacket (2026)
            </a>
          </div>
          <span className="font-sans text-small text-muted">
            {heroProduct.price} · {heroProduct.tag}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left column: rotating question + giant SplitText h1 + concrete lines + scroll cue */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div
              aria-live="polite"
              className="h-7 overflow-hidden mb-3 font-sans text-small text-muted"
            >
              {shouldReduceMotion ? (
                <span>{ROTATING_QUESTIONS[0]}</span>
              ) : (
                <motion.span
                  key={qIndex}
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.38, ease: EASE_WIPE }}
                  className="block will-change-transform"
                >
                  {ROTATING_QUESTIONS[qIndex]}
                </motion.span>
              )}
            </div>

            <SplitMaskHeading
              as="h1"
              id="hero-heading"
              immediate
              ready={curtainDone}
              delay={0.05}
              className="font-display text-hero text-text mb-6"
            >
              <span className="inline-block whitespace-nowrap">
                Theyyam
                <sup className="font-sans text-[0.26em] text-muted align-super ml-1">
                  [01]
                </sup>
              </span>{' '}
              pigment on buffalo hide
            </SplitMaskHeading>

            <p className="font-sans text-body text-text max-w-[46ch] mb-3">
              {heroProduct.material}
            </p>
            <p className="font-sans text-small text-muted max-w-[46ch] mb-8">
              {heroProduct.craftNote}
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <TextRollLink
                href="#pieces"
                onClick={(e) => onAnchorClick(e, '#pieces')}
                className="font-sans font-semibold text-small text-text border-b border-line pb-0.5"
              >
                Inspect pieces →
              </TextRollLink>

              <button
                type="button"
                onClick={(e) => onAnchorClick(e, '#marquee')}
                aria-label="Scroll to next section"
                className="inline-flex items-center gap-2 font-sans text-small text-muted hover:text-accent transition-colors duration-200 cursor-pointer"
              >
                <motion.span
                  aria-hidden="true"
                  animate={
                    shouldReduceMotion || tabHidden
                      ? { y: 0 }
                      : { y: [0, 5, 0] }
                  }
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: EASE_ENTRANCE,
                  }}
                  className="inline-block will-change-transform"
                >
                  ↓↓
                </motion.span>
                <span>Scroll</span>
              </button>
            </div>
          </div>

          {/* Right column: Studded product frame + internal parallax + interactive hotspot studs */}
          <div className="lg:col-span-6 w-full max-w-[480px] lg:max-w-none mx-auto">
            <div className="relative">
              <StuddedFrame size="lg" immediate ready={curtainDone}>
                <Placeholder
                  src={currentView.src}
                  alt={currentView.alt}
                  imgWidth={currentView.width}
                  imgHeight={currentView.height}
                  objectPosition="object-top"
                  caption="Theyyam painted leather jacket — photograph pending"
                  priority
                  spiralSize={54}
                  parallaxStyle={
                    shouldReduceMotion
                      ? undefined
                      : { y: imageY, scale: currentView.src ? 1.08 : 1 }
                  }
                />

                {/* Focusable hotspot studs on the default back view */}
                {activeViewId === 'back' && (
                  <div
                    aria-label="Material hotspots on jacket"
                    className="absolute inset-0 pointer-events-none"
                  >
                    {heroProduct.hotspots.map((spot, idx) => {
                      const isOpen = activeHotspot === spot.id;
                      return (
                        <button
                          key={spot.id}
                          type="button"
                          style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                          aria-expanded={isOpen}
                          aria-controls={`hotspot-note-${spot.id}`}
                          aria-label={`${spot.label}: inspect material note`}
                          onClick={() =>
                            setActiveHotspot((prev) =>
                              prev === spot.id ? null : spot.id
                            )
                          }
                          onMouseEnter={() => setActiveHotspot(spot.id)}
                          onFocus={() => setActiveHotspot(spot.id)}
                          className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center border cursor-pointer transition-colors duration-150 ${
                            isOpen
                              ? 'bg-accent text-on-accent border-accent'
                              : 'bg-page text-text border-line hover:border-accent'
                          }`}
                        >
                          <span className="font-sans text-[11px] font-semibold leading-none">
                            {idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </StuddedFrame>

              {/* Quiet angle switcher: Back / Front / Side / Close-up */}
              <div
                role="group"
                aria-label="Theyyam jacket views"
                className="mt-3 flex flex-wrap items-center gap-2"
              >
                {heroProduct.views.map((view) => {
                  const selected = view.id === activeViewId;
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => {
                        setActiveViewId(view.id);
                        if (view.id !== 'back') setActiveHotspot(null);
                      }}
                      aria-pressed={selected}
                      className={`px-3 py-1 font-sans text-small border transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'bg-accent text-on-accent border-accent font-semibold'
                          : 'bg-transparent text-muted border-hairline hover:text-text hover:border-line'
                      }`}
                    >
                      {view.label}
                    </button>
                  );
                })}
              </div>

              {/* Square hotspot detail note */}
              <div
                id={activeNote ? `hotspot-note-${activeNote.id}` : undefined}
                role="status"
                aria-live="polite"
                className="mt-3 min-h-[4.25rem] border border-hairline bg-surface px-4 py-3 flex items-start justify-between gap-4"
              >
                {activeNote ? (
                  <>
                    <div>
                      <p className="font-sans text-small font-semibold text-text">
                        {activeNote.label}
                      </p>
                      <p className="font-sans text-small text-muted">
                        {activeNote.note}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveHotspot(null)}
                      className="font-sans text-small text-muted hover:text-accent shrink-0 cursor-pointer"
                    >
                      Close
                    </button>
                  </>
                ) : (
                  <p className="font-sans text-small text-muted">
                    Select numbered studs [1–4] on the jacket frame to inspect
                    material and technique notes.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
