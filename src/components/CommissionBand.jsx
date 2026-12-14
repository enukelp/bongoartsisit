import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_ENTRANCE } from '../motionTokens';
import { Button } from './Button';
import { SpiralDivider } from './Ornament';
import { SplitMaskHeading } from './SplitMaskHeading';

export default function CommissionBand() {
  const shouldReduceMotion = useReducedMotion();
  const [requested, setRequested] = useState(false);

  return (
    <section
      id="commission"
      aria-labelledby="commission-heading"
      className="relative z-10 bg-surface py-16 md:py-28 border-b border-hairline"
    >
      <div className="mx-auto max-w-site px-5 md:px-10 flex flex-col items-center text-center">
        <span className="font-sans text-small text-muted mb-5">
          [H] Commissions
        </span>

        <SpiralDivider maxWidthClass="max-w-xs w-full mb-8" />

        <SplitMaskHeading
          as="h2"
          id="commission-heading"
          className="font-display text-section text-text mb-4"
        >
          Commission a single piece
        </SplitMaskHeading>

        <p className="font-sans text-body text-muted max-w-[50ch] mb-8">
          Bring a jacket, satchel, or blank hide. Pattern, pigment, and stud
          placement are agreed upon before paint touches leather.
        </p>

        {/* Sole solid button inside this band arrives last */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.28, ease: EASE_ENTRANCE }}
        >
          <Button
            variant="solid"
            surface="surface"
            onClick={() => setRequested((prev) => !prev)}
          >
            Request a commission
          </Button>
        </motion.div>

        <div
          role="status"
          aria-live="polite"
          className="mt-5 max-w-[50ch] font-sans text-small text-text min-h-[1.5em]"
        >
          {requested
            ? 'Commission desk (placeholder): send garment measurements, hide weight, and motif notes to studio@sindoorandstuds.example.'
            : ''}
        </div>
      </div>
    </section>
  );
}
