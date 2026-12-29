import { useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';

/**
 * Reusable pointer-responsive golden spotlight wrapper for selected glass cards.
 * Uses a 210px radial gradient updated directly via CSS custom properties on
 * the DOM node (zero React re-renders). Automatically inert on touch devices
 * and reduced-motion preferences.
 */
export function CursorSpotlight({ children, className = '' }) {
  const containerRef = useRef(null);
  const overlayRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const canTrack = () => {
    if (prefersReducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      return false;
    }
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  };

  const updateSpotlight = (event) => {
    if (!canTrack() || !containerRef.current || !overlayRef.current) return;
    if (event.pointerType === 'touch') return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    overlayRef.current.style.setProperty('--spot-x', `${x}px`);
    overlayRef.current.style.setProperty('--spot-y', `${y}px`);
    overlayRef.current.style.opacity = '1';
  };

  const hideSpotlight = () => {
    if (!overlayRef.current) return;
    overlayRef.current.style.opacity = '0';
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={updateSpotlight}
      onPointerEnter={updateSpotlight}
      onPointerLeave={hideSpotlight}
      className={cn('relative overflow-hidden rounded-2xl', className)}
    >
      {children}
      {/* Clearly visible golden radial spotlight confined inside card bounds */}
      <div
        ref={overlayRef}
        aria-hidden="true"
        className="cursor-spotlight-layer pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-250 ease-out"
      />
    </div>
  );
}
