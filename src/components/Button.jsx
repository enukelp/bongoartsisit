/**
 * Button component.
 * - `outline` (default): transparent background, vermilion border, wipes solid vermilion left-to-right on hover (200ms).
 * - `solid` (max one per screen): vermilion fill, dark on-accent text on dark theme, inverts to outline on hover (200ms).
 */
export function Button({
  children,
  variant = 'outline',
  surface = 'page',
  href,
  type = 'button',
  onClick,
  className = '',
  ariaLabel,
  size = 'md',
}) {
  const isSolid = variant === 'solid';
  const invertBgClass = surface === 'surface' ? 'bg-surface' : 'bg-page';
  const padClass = size === 'sm' ? 'px-4 py-2' : 'px-6 py-3';

  const baseClass = isSolid
    ? `group relative inline-flex items-center justify-center border border-accent bg-accent text-on-accent font-sans font-semibold text-small ${padClass} overflow-hidden select-none cursor-pointer`
    : `group relative inline-flex items-center justify-center border border-accent bg-transparent text-text font-sans font-semibold text-small ${padClass} overflow-hidden select-none cursor-pointer`;

  const overlayClass = isSolid
    ? `wipe-fill pointer-events-none absolute inset-0 flex items-center justify-center ${invertBgClass} text-text ${padClass}`
    : `wipe-fill pointer-events-none absolute inset-0 flex items-center justify-center bg-accent text-on-accent ${padClass}`;

  const content = (
    <>
      <span className="relative z-0">{children}</span>
      <span aria-hidden="true" className={overlayClass}>
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={`${baseClass} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${baseClass} ${className}`}
    >
      {content}
    </button>
  );
}
