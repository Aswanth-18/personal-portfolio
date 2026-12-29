import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { navigationLinks, profile } from '../../data/profile';
import { ThemeToggle } from '../ui/ThemeToggle';
import { cn } from '../../utils/cn';

/**
 * Floating liquid glass navigation bar.
 * Left: Aswanth brand | Center: section links | Right: theme toggle.
 * No Hire Me button and no social icons in the navbar.
 */
export function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = navigationLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (event, link) => {
    event.preventDefault();
    setMobileOpen(false);
    setActiveId(link.id);
    const target = document.getElementById(link.id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <nav
        aria-label="Primary navigation"
        className="glass-nav mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full px-4 py-2 sm:px-5 sm:py-2.5"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, navigationLinks[0])}
          data-cursor="interactive"
          className="font-[family-name:var(--font-heading)] text-base font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap sm:text-lg"
        >
          {profile.brand}
        </a>

        {/* Desktop links (1024px+ / lg) */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navigationLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link)}
                  data-cursor="interactive"
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap',
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full border border-[var(--glass-border-hover)] bg-[var(--surface-elevated)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right controls: Theme Toggle + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            data-cursor="interactive"
            className="glass-icon-btn h-9 w-9 rounded-full lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile navigation dropdown (below 1024px) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="glass-nav mx-auto mt-2.5 max-w-5xl rounded-3xl p-3 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navigationLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link)}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition-colors',
                        isActive
                          ? 'border border-[var(--glass-border-hover)] bg-[var(--surface-elevated)] text-[var(--accent-text)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--glass-bg)]'
                      )}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
