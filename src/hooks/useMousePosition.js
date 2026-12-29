import { useEffect, useRef } from 'react';

/**
 * Stores live pointer coordinates in a ref to avoid re-rendering React trees
 * on every mousemove event. Optional callback fires on pointer updates.
 */
export function useMousePosition(onMove) {
  const positionRef = useRef({ x: -100, y: -100, active: false });
  const callbackRef = useRef(onMove);

  useEffect(() => {
    callbackRef.current = onMove;
  }, [onMove]);

  useEffect(() => {
    const handleMouseMove = (event) => {
      positionRef.current.x = event.clientX;
      positionRef.current.y = event.clientY;
      positionRef.current.active = true;
      if (callbackRef.current) {
        callbackRef.current(positionRef.current, event);
      }
    };

    const handleMouseLeave = () => {
      positionRef.current.active = false;
      if (callbackRef.current) {
        callbackRef.current(positionRef.current, null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return positionRef;
}
