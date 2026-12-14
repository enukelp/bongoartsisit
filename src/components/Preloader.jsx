import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';

const PRELOADER_KEY = 'ss-preloader-played';
const PRELOADER_SPIRAL_PATH =
  'M24 24 C24 21.5, 26.8 21.5, 27 24 C27.2 27.5, 22.8 28.5, 20.5 26 C17.8 23, 19.5 17.5, 24 16.8 C29.8 16, 33 21.5, 31.8 27 C30.4 33.4, 22.8 35.8, 17.4 32 C11.4 27.8, 11.8 18, 18.2 12.8 C25.6 6.8, 36.8 10.6, 39.5 20';

export function Preloader({ onDone }) {
  const prefersReducedOnMount = useMemo(() => {
    if (typeof window === 'undefined') return true;
    try {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {
      return false;
    }
  }, []);

  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined' || prefersReducedOnMount) return false;
    try {
      return sessionStorage.getItem(PRELOADER_KEY) !== '1';
    } catch {
      return false;
    }
  });

  const [count, setCount] = useState(0);
  const pathRef = useRef(null);
  const topHalfRef = useRef(null);
  const bottomHalfRef = useRef(null);
  const centerRef = useRef(null);
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  const finishPreloader = useCallback(() => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.revert();
      ctxRef.current = null;
    }
    try {
      sessionStorage.setItem(PRELOADER_KEY, '1');
    } catch {
      // Storage unavailable.
    }
    setVisible(false);
    if (onDoneRef.current) onDoneRef.current();
  }, []);

  useEffect(() => {
    if (!visible) {
      if (onDoneRef.current) onDoneRef.current();
      return undefined;
    }

    try {
      sessionStorage.setItem(PRELOADER_KEY, '1');
    } catch {
      // Storage unavailable.
    }

    const pathEl = pathRef.current;
    const topEl = topHalfRef.current;
    const bottomEl = bottomHalfRef.current;
    const centerEl = centerRef.current;

    if (!pathEl || !topEl || !bottomEl || !centerEl) {
      finishPreloader();
      return undefined;
    }

    const ctx = gsap.context(() => {
      const length = pathEl.getTotalLength();
      gsap.set(pathEl, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });
      gsap.set([topEl, bottomEl], {
        clipPath: 'inset(0% 0% 0% 0%)',
      });

      const counterObj = { val: 0 };
      const tl = gsap.timeline({
        onComplete: finishPreloader,
      });

      // 0 -> 0.70s: spiral draws + 0 to 100 counter climbs
      tl.to(pathEl, {
        strokeDashoffset: 0,
        duration: 0.68,
        ease: 'power3.inOut',
      })
        .to(
          counterObj,
          {
            val: 100,
            duration: 0.68,
            ease: 'power2.inOut',
            onUpdate: () => setCount(Math.round(counterObj.val)),
          },
          0
        )
        // 0.68 -> 0.80s: center mark drops out cleanly
        .to(
          centerEl,
          {
            opacity: 0,
            scale: 0.94,
            duration: 0.12,
            ease: 'power2.in',
          },
          0.68
        )
        // 0.74 -> 1.28s: split curtain wipes off top and bottom (<= 1.4s total)
        .to(
          topEl,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.54,
            ease: 'power4.inOut',
          },
          0.74
        )
        .to(
          bottomEl,
          {
            clipPath: 'inset(100% 0% 0% 0%)',
            duration: 0.54,
            ease: 'power4.inOut',
          },
          0.74
        );
    });
    ctxRef.current = ctx;

    // Hard 1.4s safety timeout
    timerRef.current = window.setTimeout(finishPreloader, 1400);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        finishPreloader();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      ctx.revert();
      ctxRef.current = null;
    };
    // Run once on mount when visible.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible || prefersReducedOnMount) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label="Loading Sindoor and Studs"
      className="fixed inset-0 z-[70] pointer-events-auto"
    >
      <div
        ref={topHalfRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-page will-change-[clip-path]"
      />
      <div
        ref={bottomHalfRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-page will-change-[clip-path]"
      />

      <div
        ref={centerRef}
        className="absolute inset-0 flex flex-col items-center justify-center gap-4 pointer-events-none"
      >
        <svg
          width="74"
          height="74"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="text-line"
        >
          <path
            ref={pathRef}
            d={PRELOADER_SPIRAL_PATH}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="square"
          />
        </svg>
        <div className="flex items-baseline gap-4">
          <span className="font-display text-card text-text">
            Sindoor &amp; Studs
          </span>
          <span className="font-sans text-small text-muted tabular-nums">
            {String(count).padStart(3, '0')}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={finishPreloader}
        className="absolute bottom-6 right-6 px-3 py-1.5 text-small font-sans text-text border border-line bg-page hover:bg-accent hover:text-on-accent hover:border-accent transition-colors duration-150"
      >
        Skip intro
      </button>
    </div>
  );
}
