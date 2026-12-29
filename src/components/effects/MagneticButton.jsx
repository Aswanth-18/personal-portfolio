import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';

/**
 * Subtle magnetic button wrapper using Motion values (zero React re-renders).
 * Caps displacement to ~6px with spring return. Disabled on touch devices and
 * reduced-motion preferences so keyboard and tap interactions stay completely stable.
 */
export function MagneticButton({
  children,
  className = '',
  strength = 0.18,
  maxOffset = 6,
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 24, mass: 0.4 });

  const canMagnetize = () => {
    if (prefersReducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      return false;
    }
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  };

  const handleMouseMove = (event) => {
    if (!canMagnetize() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) * strength;
    rawX.set(Math.max(-maxOffset, Math.min(maxOffset, offsetX)));
    rawY.set(Math.max(-maxOffset, Math.min(maxOffset, offsetY)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('inline-flex', className)}
    >
      {children}
    </motion.div>
  );
}
