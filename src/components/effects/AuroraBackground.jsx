/**
 * Enhanced organic Aurora Background.
 * Uses layered flowing ribbons and elliptical ambient pools (not simple circles)
 * with balanced blur so champagne gold, amber, and bronze lighting are clearly
 * observable while maintaining readability in both themes.
 */
export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      style={{ opacity: 'var(--aurora-opacity-scale)' }}
    >
      {/* Flowing sweeping champagne-gold ribbon (top-left to center) */}
      <div
        className="aurora-blob-one absolute -top-[14%] -left-[18%] h-[42vh] min-h-[300px] w-[118vw] rounded-[46%_54%_62%_38%/48%_42%_58%_52%] blur-[58px] transition-opacity duration-500"
        style={{ background: 'var(--aurora-1)' }}
      />

      {/* Deep elliptical bronze/amber ambient pool (center-right) */}
      <div
        className="aurora-blob-two absolute top-[24%] -right-[16%] h-[68vh] min-h-[420px] w-[78vw] max-w-[980px] rounded-[58%_42%_45%_55%/52%_60%_40%_48%] blur-[68px] transition-opacity duration-500"
        style={{ background: 'var(--aurora-2)' }}
      />

      {/* Lower sweeping counter-ribbon for continuity down the page */}
      <div
        className="aurora-blob-three absolute -bottom-[12%] -left-[14%] h-[46vh] min-h-[320px] w-[110vw] rounded-[52%_48%_38%_62%/55%_45%_55%_45%] blur-[60px] transition-opacity duration-500"
        style={{ background: 'var(--aurora-3)' }}
      />
    </div>
  );
}
