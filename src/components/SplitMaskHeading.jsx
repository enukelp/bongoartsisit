import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * GSAP SplitText line-by-line mask reveal.
 * Degrades to plain static text under prefers-reduced-motion.
 * Supports optional superscript bracketed token on a line via `superWord` & `superTag`.
 */
export function SplitMaskHeading({
  as: Tag = 'h2',
  id,
  children,
  className = '',
  immediate = false,
  ready = true,
  delay = 0,
}) {
  const headingRef = useRef(null);

  useGSAP(
    () => {
      const el = headingRef.current;
      if (!el) return undefined;

      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (immediate && !ready) {
          gsap.set(el, { opacity: 0 });
          return undefined;
        }
        gsap.set(el, { opacity: 1 });

        let anim = null;
        const split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit(self) {
            if (anim) anim.kill();

            if (immediate) {
              anim = gsap.from(self.lines, {
                yPercent: 108,
                duration: 0.72,
                stagger: 0.08,
                delay,
                ease: 'power3.out',
                clearProps: 'transform',
              });
            } else {
              anim = gsap.from(self.lines, {
                yPercent: 108,
                duration: 0.72,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform',
                scrollTrigger: {
                  trigger: el,
                  start: 'top 90%',
                  once: true,
                },
              });
            }
            return anim;
          },
        });

        return () => {
          if (anim) anim.kill();
          split.revert();
        };
      });

      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(el, { opacity: 1 });
      });

      return () => mm.revert();
    },
    { dependencies: [immediate, ready, delay], scope: headingRef }
  );

  return (
    <Tag ref={headingRef} id={id} className={className}>
      {children}
    </Tag>
  );
}
