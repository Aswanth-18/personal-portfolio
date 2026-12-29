import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="interactive"]';
const VIEW_SELECTOR = '[data-cursor="view"]';
const NATIVE_TEXT_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [data-cursor="text"]';

/**
 * Dual Orbit Custom Cursor (Foundation Version)
 * Three-layer precision cursor:
 *   1. Central precision dot (instant tracking)
 *   2. Thin continuous inner orbit (smooth follow + subtle breathing)
 *   3. Segmented outer orbit (smooth follow + slow rotation)
 *
 * Automatically disables on coarse-pointer/touch devices and reduced-motion.
 * Updates DOM transforms directly via refs + requestAnimationFrame.
 */
export function DualOrbitCursor({
  dotSize = 5,
  innerSize = 26,
  outerSize = 40,
  strokeWidth = 1.25,
}) {
  const prefersReducedMotion = useReducedMotion();
  const [isCapable, setIsCapable] = useState(false);

  const dotRef = useRef(null);
  const innerRef = useRef(null);
  const outerRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateCapability = () => {
      setIsCapable(pointerQuery.matches && !prefersReducedMotion);
    };

    updateCapability();
    pointerQuery.addEventListener('change', updateCapability);
    return () => pointerQuery.removeEventListener('change', updateCapability);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const root = document.documentElement;
    if (!isCapable) {
      root.classList.remove('custom-cursor-active');
      return undefined;
    }

    root.classList.add('custom-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let innerX = -100;
    let innerY = -100;
    let outerX = -100;
    let outerY = -100;
    let visible = false;
    let hiddenForText = false;
    let mode = 'default'; // 'default' | 'hover' | 'view'
    let pressed = false;
    let rafId = null;

    const applyVisibility = () => {
      const opacity = visible && !hiddenForText ? '1' : '0';
      if (dotRef.current) dotRef.current.style.opacity = opacity;
      if (innerRef.current) innerRef.current.style.opacity = opacity;
      if (outerRef.current) outerRef.current.style.opacity = opacity;
      if (labelRef.current) {
        labelRef.current.style.opacity =
          visible && !hiddenForText && mode === 'view' ? '1' : '0';
      }
    };

    const getScales = () => {
      if (pressed) return { dot: 0.85, inner: 0.8, outer: 0.78 };
      if (mode === 'view') return { dot: 0, inner: 1.5, outer: 1.6 };
      if (mode === 'hover') return { dot: 1.2, inner: 1.32, outer: 1.38 };
      return { dot: 1, inner: 1, outer: 1 };
    };

    const animate = () => {
      innerX += (targetX - innerX) * 0.24;
      innerY += (targetY - innerY) * 0.24;
      outerX += (targetX - outerX) * 0.14;
      outerY += (targetY - outerY) * 0.14;

      const scales = getScales();

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${scales.dot})`;
      }
      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${innerX}px, ${innerY}px, 0) translate(-50%, -50%) scale(${scales.inner})`;
      }
      if (outerRef.current) {
        outerRef.current.style.transform = `translate3d(${outerX}px, ${outerY}px, 0) translate(-50%, -50%) scale(${scales.outer})`;
      }
      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${innerX}px, ${innerY}px, 0) translate(-50%, -50%) scale(${mode === 'view' ? 1 : 0.8})`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const updateTargetState = (target) => {
      if (!(target instanceof Element)) {
        hiddenForText = false;
        mode = 'default';
        return;
      }

      if (target.closest(NATIVE_TEXT_SELECTOR)) {
        hiddenForText = true;
        mode = 'default';
        return;
      }

      hiddenForText = false;

      if (target.closest(VIEW_SELECTOR)) {
        mode = 'view';
      } else if (target.closest(INTERACTIVE_SELECTOR)) {
        mode = 'hover';
      } else {
        mode = 'default';
      }
    };

    const handleMouseMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        innerX = targetX;
        innerY = targetY;
        outerX = targetX;
        outerY = targetY;
        visible = true;
      }
      updateTargetState(event.target);
      applyVisibility();
    };

    const handleMouseDown = () => {
      pressed = true;
    };

    const handleMouseUp = () => {
      pressed = false;
    };

    const handleMouseLeave = () => {
      visible = false;
      applyVisibility();
    };

    const handleMouseEnter = () => {
      visible = true;
      applyVisibility();
    };

    const startLoop = () => {
      if (rafId === null && !document.hidden) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    startLoop();

    return () => {
      root.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      stopLoop();
    };
  }, [isCapable]);

  if (!isCapable) return null;

  const outerRadius = (outerSize - strokeWidth * 2) / 2;
  const innerRadius = (innerSize - strokeWidth * 2) / 2;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
    >
      {/* Layer 3: Segmented / dashed outer orbit */}
      <div
        ref={outerRef}
        className="fixed top-0 left-0 opacity-0 transition-opacity duration-200 will-change-transform"
        style={{ width: outerSize, height: outerSize }}
      >
        <svg
          width={outerSize}
          height={outerSize}
          viewBox={`0 0 ${outerSize} ${outerSize}`}
          className="orbit-outer-spin h-full w-full"
        >
          <circle
            cx={outerSize / 2}
            cy={outerSize / 2}
            r={outerRadius}
            fill="none"
            stroke="var(--cursor-color)"
            strokeWidth={strokeWidth}
            strokeOpacity="0.62"
            strokeDasharray="10 8 4 8"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Layer 2: Thin continuous inner orbit */}
      <div
        ref={innerRef}
        className="fixed top-0 left-0 opacity-0 transition-opacity duration-200 will-change-transform"
        style={{ width: innerSize, height: innerSize }}
      >
        <svg
          width={innerSize}
          height={innerSize}
          viewBox={`0 0 ${innerSize} ${innerSize}`}
          className="orbit-inner-breathe h-full w-full"
        >
          <circle
            cx={innerSize / 2}
            cy={innerSize / 2}
            r={innerRadius}
            fill="none"
            stroke="var(--cursor-color)"
            strokeWidth={strokeWidth}
            strokeOpacity="0.88"
          />
        </svg>
      </div>

      {/* Layer 1: Central precision dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 rounded-full opacity-0 transition-opacity duration-150 will-change-transform"
        style={{
          width: dotSize,
          height: dotSize,
          backgroundColor: 'var(--cursor-color)',
        }}
      />

      {/* Optional VIEW label for project cards (Phase 4 ready) */}
      <div
        ref={labelRef}
        className="fixed top-0 left-0 rounded-full px-2 py-0.5 text-[9px] font-semibold tracking-[0.14em] uppercase opacity-0 transition-opacity duration-200 will-change-transform"
        style={{
          backgroundColor: 'var(--cursor-label-bg)',
          color: 'var(--cursor-label-text)',
        }}
      >
        View
      </div>
    </div>
  );
}
