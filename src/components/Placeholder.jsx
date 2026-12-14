import { motion } from 'motion/react';
import { Spiral } from './Ornament';

/**
 * 4:5 image slot that renders either a WebP photograph or the dashed line-colour Spiral placeholder.
 * Reserving 4:5 aspect ratio guarantees zero layout shift and zero distortion.
 */
export function Placeholder({
  src,
  alt,
  caption = 'Photograph pending',
  priority = false,
  spiralSize = 44,
  frameMode = true,
  imgWidth = 466,
  imgHeight = 582,
  objectPosition = 'object-center',
  parallaxStyle,
  className = '',
  imageClassName = '',
}) {
  if (src) {
    return (
      <div className={`aspect-[4/5] w-full overflow-hidden bg-raised ${className}`}>
        <motion.img
          src={src}
          alt={alt}
          width={imgWidth}
          height={imgHeight}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          style={parallaxStyle}
          className={`h-full w-full object-cover ${objectPosition} block will-change-transform ${imageClassName}`}
        />
      </div>
    );
  }

  const borderTone = frameMode
    ? 'border-line text-text bg-raised'
    : 'border-line text-text bg-surface';

  return (
    <div
      role="img"
      aria-label={alt}
      className={`aspect-[4/5] w-full overflow-hidden border border-dashed flex flex-col items-center justify-center p-5 text-center ${borderTone} ${className}`}
    >
      <motion.div
        style={parallaxStyle}
        className="flex flex-col items-center justify-center gap-3 will-change-transform"
      >
        <Spiral size={spiralSize} className="text-line" />
        <span className="font-sans text-small text-muted max-w-[22ch] leading-snug">
          {caption}
        </span>
      </motion.div>
    </div>
  );
}
