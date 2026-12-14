import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { craftCredentials } from '../data/products';
import { SplitMaskHeading } from './SplitMaskHeading';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function CredentialsSection() {
  const sectionRef = useRef(null);
  const [counts, setCounts] = useState(() =>
    craftCredentials.map(() => 0)
  );
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        setReduced(false);
        const tweens = craftCredentials.map((item, idx) => {
          const obj = { val: 0 };
          return gsap.to(obj, {
            val: item.stat,
            duration: 1.0,
            ease: 'power2.out',
            onUpdate: () => {
              const nextVal = Math.round(obj.val);
              setCounts((prev) => {
                if (prev[idx] === nextVal) return prev;
                const copy = [...prev];
                copy[idx] = nextVal;
                return copy;
              });
            },
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          });
        });

        return () => tweens.forEach((t) => t.kill());
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        setReduced(true);
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="credentials"
      ref={sectionRef}
      aria-labelledby="credentials-heading"
      className="relative z-10 bg-page py-16 md:py-28 border-b border-hairline"
    >
      <div className="mx-auto max-w-site px-5 md:px-10">
        <div className="mb-10 md:mb-12">
          <span className="block font-sans text-small text-muted mb-3">
            [G] Craft credentials
          </span>
          <SplitMaskHeading
            as="h2"
            id="credentials-heading"
            className="font-display text-section text-text"
          >
            Bench numbers
          </SplitMaskHeading>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-hairline border border-hairline">
          {craftCredentials.map((block, idx) => {
            const displayVal = reduced ? block.stat : counts[idx];
            return (
              <div
                key={block.marker}
                className="bg-page p-6 md:p-10 flex flex-col justify-between gap-6"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-sans text-small text-muted">
                    {block.marker}
                  </span>
                  <h3 className="font-display text-card text-text">
                    {block.heading}
                  </h3>
                </div>

                <div className="flex items-baseline gap-3">
                  <span className="font-display text-[3.2rem] md:text-[4.2rem] leading-none text-text tabular-nums">
                    {displayVal}
                  </span>
                  <span className="font-sans text-body text-muted">
                    {block.unit}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5 border-t border-hairline pt-4">
                  <p className="font-sans text-small font-semibold text-text">
                    {block.label}
                  </p>
                  <p className="font-sans text-small text-muted max-w-[44ch]">
                    {block.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
