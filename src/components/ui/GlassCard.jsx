import { cn } from '../../utils/cn';

/**
 * Reusable glossy surface component built on the centralized theme tokens.
 * Supports selective translucency, backdrop blur, subtle reflections, and
 * controlled hover elevation.
 */
export function GlassCard({
  children,
  className = '',
  interactive = false,
  as = 'div',
  ...props
}) {
  const Component = as;

  return (
    <Component
      className={cn(
        'glass-card rounded-2xl',
        interactive && 'glass-card-interactive',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
