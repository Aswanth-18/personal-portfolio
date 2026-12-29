/**
 * Barely-visible fine-grain texture overlay using inline SVG turbulence.
 * Kept static and non-interactive so readability is never affected.
 */
export function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] select-none"
      style={{ opacity: 'var(--grain-opacity)' }}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="portfolio-grain-filter">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.68"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#portfolio-grain-filter)" />
      </svg>
    </div>
  );
}
