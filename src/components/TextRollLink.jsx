/**
 * Text-roll hover link (200ms).
 * Primary text slides up while an aria-hidden copy slides in from below.
 */
export function TextRollLink({
  children,
  href,
  onClick,
  className = '',
  ariaLabel,
  asButton = false,
}) {
  const inner = (
    <span className="relative inline-block overflow-hidden align-bottom leading-tight">
      <span className="text-roll-inner text-roll-primary">{children}</span>
      <span
        aria-hidden="true"
        className="text-roll-inner text-roll-clone absolute left-0 top-0 text-accent"
      >
        {children}
      </span>
    </span>
  );

  if (asButton) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={ariaLabel}
        className={`group inline-flex items-center cursor-pointer ${className}`}
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`group inline-flex items-center ${className}`}
    >
      {inner}
    </a>
  );
}
