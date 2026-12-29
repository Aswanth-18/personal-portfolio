import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile, socialLinks } from '../data/profile';
import { Button } from '../components/ui/Button';
import { MagneticButton } from '../components/effects/MagneticButton';
import { SocialIcon } from '../components/ui/SocialIcons';
import { useReducedMotion } from '../hooks/useReducedMotion';

const HERO_SOCIAL_IDS = ['github', 'linkedin', 'instagram'];

const EASE = [0.19, 1, 0.22, 1];

/**
 * Centered Creative Editorial Hero Section.
 * Clearly noticeable word-by-word reveal for full name and sequential reveal
 * for Think. Build. Evolve., preserving exact alignment, sizes, and spacing.
 */
export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const heroSocials = HERO_SOCIAL_IDS.map((id) =>
    socialLinks.find((item) => item.id === id)
  ).filter((item) => item && item.url);

  const nameWords = profile.fullName.split(' ');
  const taglineWords = profile.tagline.split(' ');

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const revealProps = (delay, y = 20, duration = 0.6) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration, delay, ease: EASE },
        };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen scroll-mt-0 flex-col items-center justify-center px-5 pt-28 pb-16 sm:px-8 sm:pt-32 sm:pb-20"
    >
      {/* Stronger dedicated Hero ambient aurora canopy */}
      <div
        aria-hidden="true"
        className="aurora-hero-canopy pointer-events-none absolute top-0 left-1/2 -z-10 h-[92vh] w-[140vw] max-w-[1600px] blur-[68px]"
        style={{ background: 'var(--aurora-hero-glow)' }}
      />

      <div className="mx-auto mt-6 flex w-full max-w-4xl flex-col items-center text-center sm:mt-10">
        {/* 1. Full Name — Word-by-word reveal (Aswanthamudan -> S) */}
        <h1 className="text-[2.35rem] leading-[1.08] font-bold tracking-[-0.04em] text-[var(--text-primary)] sm:text-6xl lg:text-[4.65rem]">
          {nameWords.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="mr-[0.24em] inline-block overflow-hidden pb-1 align-bottom last:mr-0"
            >
              <motion.span
                className="inline-block"
                {...(prefersReducedMotion
                  ? {}
                  : {
                      initial: { opacity: 0, y: 24 },
                      animate: { opacity: 1, y: 0 },
                      transition: {
                        duration: 0.65,
                        delay: 0.18 + index * 0.14,
                        ease: EASE,
                      },
                    })}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* 2. Professional Identity */}
        <motion.p
          {...revealProps(0.46, 18, 0.56)}
          className="mt-3 text-base font-medium tracking-[0.04em] text-[var(--accent-text)] sm:mt-4 sm:text-xl"
        >
          {profile.title}
        </motion.p>

        {/* 3. Glossy Rounded-Square Social Icons */}
        <div
          className="mt-6 flex items-center justify-center gap-3 sm:mt-7"
          aria-label="Social profiles"
        >
          {heroSocials.map((social, index) => (
            <motion.a
              key={social.id}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.label} (opens in a new tab)`}
              title={social.label}
              data-cursor="interactive"
              className="glass-icon-btn h-11 w-11 rounded-xl"
              {...revealProps(0.54 + index * 0.07, 16, 0.48)}
            >
              <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
            </motion.a>
          ))}
        </div>

        {/* 4. Tagline — Independent native CSS reveal: Think. -> Build. -> Evolve. */}
        <p className="mt-8 font-[family-name:var(--font-heading)] text-lg font-medium tracking-[0.08em] text-[var(--text-primary)] uppercase sm:mt-10 sm:text-xl">
          {taglineWords.map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="mr-[0.38em] inline-block overflow-hidden pb-0.5 align-bottom last:mr-0"
            >
              <span
                className={
                  prefersReducedMotion
                    ? 'inline-block'
                    : `tagline-word-anim tagline-word-${index + 1} inline-block`
                }
              >
                {word}
              </span>
            </span>
          ))}
        </p>

        {/* 5. Hero Description */}
        <motion.p
          {...revealProps(1.22, 18, 0.58)}
          className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-[var(--text-secondary)] sm:text-lg"
        >
          {profile.heroDescription}
        </motion.p>

        {/* 6. Single Magnetic Primary CTA */}
        <motion.div
          {...revealProps(1.36, 18, 0.58)}
          className="mt-9 flex w-full items-center justify-center sm:w-auto"
        >
          <MagneticButton className="w-full sm:w-auto">
            <Button
              variant="primary"
              size="lg"
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto"
            >
              Explore My Work
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
            </Button>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
        data-cursor="interactive"
        className="mt-8 inline-flex flex-col items-center gap-2 text-[11px] font-medium tracking-[0.16em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--accent-text)] cursor-pointer sm:mt-10"
      >
        <span>Scroll</span>
        <span className="scroll-cue-anim inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)]">
          <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
        </span>
      </button>
    </section>
  );
}
