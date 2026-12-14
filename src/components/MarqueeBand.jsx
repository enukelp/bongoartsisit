import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Stud, TeardropStrip } from './Ornament';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MARQUEE_ITEMS = [
  'Theyyam',
  'Kolam',
  'Kalamkari',
  'Hand-cut leather',
  'Brass studs',
];

export function MarqueeBand() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const [tabHidden, setTabHidden] = useState(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Velocity-reactive speed boost via Web Animations API playbackRate tied to ScrollTrigger
  useGSAP(
    () => {
      if (shouldReduceMotion || !trackRef.current) return undefined;
      const el = trackRef.current;

      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        let resetTimer = null;
        const st = ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const anim = el.getAnimations?.()[0];
            if (!anim) return;
            const boost = Math.min(2.6, 1 + Math.abs(self.getVelocity()) / 1200);
            anim.playbackRate = boost;
            if (resetTimer) window.clearTimeout(resetTimer);
            resetTimer = window.setTimeout(() => {
              const currentAnim = el.getAnimations?.()[0];
              if (currentAnim) currentAnim.playbackRate = 1;
            }, 140);
          },
        });
        return () => {
          if (resetTimer) window.clearTimeout(resetTimer);
          st.kill();
        };
      });

      return () => mm.revert();
    },
    { dependencies: [shouldReduceMotion], scope: sectionRef }
  );

  const renderGroup = (prefix) =>
    MARQUEE_ITEMS.map((item, idx) => (
      <span
        key={`${prefix}-${idx}`}
        className="inline-flex items-center gap-6 px-3 font-display text-[1.45rem] md:text-[1.9rem] text-text shrink-0"
      >
        <span>{item}</span>
        <Stud size={8} />
      </span>
    ));

  return (
    <section
      id="marquee"
      ref={sectionRef}
      aria-label="Traditions and materials"
      className="relative z-10 bg-page"
    >
      <TeardropStrip />

      <div className="mx-auto max-w-site px-5 md:px-10 pt-5 pb-2 flex items-center justify-between font-sans text-small text-muted">
        <span>[B] Traditions &amp; materials</span>
        <span className="hidden sm:inline">Source-credited craft lineages</span>
      </div>

      <div
        className={`marquee-wrap border-b border-hairline py-5 overflow-hidden ${
          tabHidden ? 'is-paused' : ''
        }`}
      >
        {shouldReduceMotion ? (
          <div className="mx-auto max-w-site px-5 md:px-10 flex flex-wrap items-center gap-y-2">
            {renderGroup('static')}
          </div>
        ) : (
          <div ref={trackRef} className="marquee-track">
            <div className="flex items-center">{renderGroup('a')}</div>
            <div className="flex items-center" aria-hidden="true">
              {renderGroup('b')}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
