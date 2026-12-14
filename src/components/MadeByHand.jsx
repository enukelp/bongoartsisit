import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { editorialStyling } from '../data/products';
import { ScrollLeaf } from './Ornament';
import { Placeholder } from './Placeholder';
import { SplitMaskHeading } from './SplitMaskHeading';
import { TextRollLink } from './TextRollLink';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const PARAGRAPHS = [
  {
    marker: '[1]',
    text: 'Placeholder workshop copy: raw full-grain buffalo and vegetable-tanned goat hides are chosen for dense grain and firm drape before any template is chalked.',
  },
  {
    marker: '[2]',
    text: 'Four thin coats of flexible acrylic leather pigment are brushed over sealed grain so colour holds deep without cracking across elbows, collars, or straps.',
  },
  {
    marker: '[3]',
    text: 'Motifs draw from Theyyam, Kolam, and Kalamkari lineages with explicit credit. Sacred figures are never placed on footwear or floor-touching objects.',
  },
];

export function MadeByHand({ onAnchorClick }) {
  const sectionRef = useRef(null);
  const scrubParaRef = useRef(null);
  const paraRefs = useRef([]);
  const [activePara, setActivePara] = useState(0);
  const [editorialViewIdx, setEditorialViewIdx] = useState(0);
  const currentEditorial =
    editorialStyling.views[editorialViewIdx] || editorialStyling.views[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Highlight active bracketed number [1] [2] [3] based on scroll position
        const triggers = paraRefs.current
          .filter(Boolean)
          .map((el, idx) =>
            ScrollTrigger.create({
              trigger: el,
              start: 'top 62%',
              end: 'bottom 42%',
              onEnter: () => setActivePara(idx),
              onEnterBack: () => setActivePara(idx),
            })
          );

        // Word-by-word opacity scrub (20% to 100%) on key paragraph [2]
        let wordSplit = null;
        let wordTween = null;
        if (scrubParaRef.current) {
          wordSplit = SplitText.create(scrubParaRef.current, {
            type: 'words',
          });
          gsap.set(wordSplit.words, { opacity: 0.2 });
          wordTween = gsap.to(wordSplit.words, {
            opacity: 1,
            stagger: 0.04,
            ease: 'none',
            scrollTrigger: {
              trigger: scrubParaRef.current,
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: true,
            },
          });
        }

        return () => {
          triggers.forEach((t) => t.kill());
          if (wordTween) wordTween.kill();
          if (wordSplit) wordSplit.revert();
        };
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="made-by-hand"
      ref={sectionRef}
      aria-labelledby="made-by-hand-heading"
      className="relative z-10 bg-page py-16 md:py-28 border-b border-hairline"
    >
      <div className="mx-auto max-w-site px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left: sticky bracketed heading + single ScrollLeaf on the page */}
        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-sans text-small text-muted">[C]</span>
            {/* Scroll leaf appears once on the whole page */}
            <ScrollLeaf size={32} />
          </div>

          <SplitMaskHeading
            as="h2"
            id="made-by-hand-heading"
            className="font-display text-section text-text mb-4"
          >
            Made by hand
          </SplitMaskHeading>

          <p className="font-sans text-small text-muted max-w-[36ch] mb-6">
            Every cut, brushstroke, and metal rivet stays in the studio from
            raw hide to finished jacket.
          </p>

          {/* Editorial Agni styling-board photograph (never a product) */}
          <figure className="max-w-[260px]">
            <div className="border border-hairline">
              <Placeholder
                src={currentEditorial.src}
                alt={currentEditorial.alt}
                imgWidth={currentEditorial.width}
                imgHeight={currentEditorial.height}
                objectPosition="object-top"
                frameMode={false}
              />
            </div>
            <figcaption className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-sans text-small text-muted">
              <span>{editorialStyling.caption}</span>
              <span className="flex gap-1.5">
                {editorialStyling.views.map((view, idx) => (
                  <button
                    key={view.id}
                    type="button"
                    onClick={() => setEditorialViewIdx(idx)}
                    aria-pressed={editorialViewIdx === idx}
                    className={`px-2 py-0.5 border text-[12px] cursor-pointer transition-colors duration-150 ${
                      editorialViewIdx === idx
                        ? 'border-accent text-text'
                        : 'border-hairline text-muted hover:text-text'
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Right: three numbered paragraphs + word-by-word scrub on [2] + text-roll link */}
        <div className="lg:col-span-7 flex flex-col gap-10">
          {PARAGRAPHS.map((para, idx) => {
            const isActive = activePara === idx;
            return (
              <div
                key={para.marker}
                ref={(el) => {
                  paraRefs.current[idx] = el;
                }}
                className="border-t border-hairline pt-6 grid grid-cols-12 gap-4 items-baseline"
              >
                <span
                  className={`col-span-2 sm:col-span-1 font-sans text-small font-semibold transition-colors duration-200 ${
                    isActive ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {para.marker}
                </span>

                <p
                  ref={idx === 1 ? scrubParaRef : undefined}
                  className="col-span-10 sm:col-span-11 font-sans text-[1.15rem] md:text-[1.28rem] leading-relaxed text-text max-w-[54ch]"
                >
                  {para.text}
                </p>
              </div>
            );
          })}

          <div className="pt-2">
            <TextRollLink
              href="#process"
              onClick={(e) => onAnchorClick(e, '#process')}
              className="font-sans font-semibold text-small text-text border-b border-line pb-0.5"
            >
              See four-step workshop process →
            </TextRollLink>
          </div>
        </div>
      </div>
    </section>
  );
}
