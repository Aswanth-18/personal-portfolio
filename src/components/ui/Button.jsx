import { cn } from '../../utils/cn';

/**
 * Reusable glossy button with WCAG-verified contrast in both themes.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  as = 'button',
  ...props
}) {
  const Component = as;

  const variantClasses = {
    primary: 'btn-gloss-primary',
    secondary: 'btn-gloss-secondary',
    ghost:
      'bg-transparent text-[var(--text-primary)] hover:bg-[var(--glass-bg)] border border-transparent hover:border-[var(--glass-border)] transition-colors duration-200',
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-sm sm:text-base',
  };

  const sharedProps =
    Component === 'button' ? { type, ...props } : { ...props };

  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] whitespace-nowrap cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)] disabled:opacity-50 disabled:pointer-events-none',
        variantClasses[variant] || variantClasses.primary,
        sizeClasses[size] || sizeClasses.md,
        className
      )}
      data-cursor="interactive"
      {...sharedProps}
    >
      {children}
    </Component>
  );
}
