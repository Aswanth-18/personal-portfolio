import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile';

/**
 * Minimal Footer with brand, tagline, back-to-top control,
 * divider, dynamic copyright year, and closing statement.
 */
export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border)] px-5 py-10 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          {/* Brand & Tagline */}
          <div>
            <p className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-tight text-[var(--text-primary)]">
              {profile.brand}
            </p>
            <p className="mt-1 text-xs font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
              {profile.tagline}
            </p>
          </div>

          {/* Back to top */}
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            data-cursor="interactive"
            className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)] cursor-pointer"
          >
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>© {year} {profile.fullName} — All rights reserved.</p>
          <p>{profile.footer.statement}</p>
        </div>
      </div>
    </footer>
  );
}
