import { motion } from 'motion/react';
import { Compass, GraduationCap, Hammer } from 'lucide-react';
import { profile } from '../data/profile';
import { CursorSpotlight } from '../components/effects/CursorSpotlight';
import { TextReveal } from '../components/effects/TextReveal';
import { GlassCard } from '../components/ui/GlassCard';

/**
 * Behind the Code — Hybrid Editorial + Selective Bento About Section.
 * Uses the actual formal portrait in a creative arched frame and exactly
 * three supporting Bento cards: Education, Interests, and Learning approach.
 */
export function About() {
  const { about, portraitPath, fullName, title } = profile;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 sm:mb-16"
        >
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--accent-text)] uppercase">
            About
          </p>
          <h2
            id="about-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl"
          >
            {about.heading}
          </h2>
        </motion.div>

        {/* Asymmetric Editorial Top Row: Arched Portrait + Introduction */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[300px] sm:max-w-[330px] lg:col-span-5 lg:mx-0 lg:max-w-[350px]"
          >
            {/* Floating Halo Glass — Final Portrait Design */}
            <div className="group relative mx-auto px-4 py-6 sm:px-6 sm:py-8">
              {/* Layer 1: Ambient Circular Golden Halo (glow + refined inner ring) */}
              <div
                aria-hidden="true"
                className="halo-breathe-anim pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[118%] rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, var(--glow) 0%, var(--glow-secondary) 46%, transparent 72%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[102%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent)]/40 shadow-[0_0_48px_-8px_var(--glow)] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />

              {/* Layer 2: Floating Glass Frame + offset backing plate */}
              <div className="portrait-float-anim relative">
                {/* Offset translucent backing glass layer for floating depth */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-[var(--glass-border)] bg-[var(--glass-bg)] opacity-70 backdrop-blur-md transition-transform duration-500 ease-out group-hover:translate-x-4 group-hover:translate-y-4"
                />

                {/* Layer 4: Primary glossy translucent glass frame with reflections */}
                <div className="glass-card glass-card-interactive relative z-10 rounded-[2rem] p-2.5 sm:p-3">
                  {/* Layer 3: Original unmodified formal portrait */}
                  <div className="overflow-hidden rounded-[1.45rem] border border-[var(--glass-border-hover)] bg-[var(--surface-elevated)] shadow-[inset_0_1px_0_var(--glass-highlight)]">
                    <img
                      src={portraitPath}
                      alt={`${fullName} — ${title}`}
                      width="800"
                      height="1000"
                      loading="lazy"
                      decoding="async"
                      className="block aspect-[4/5] w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-base leading-[1.85] text-[var(--text-secondary)] sm:text-lg">
              {about.introduction}
            </p>

            <p className="mt-8 border-l-2 border-[var(--accent)] pl-5 font-[family-name:var(--font-heading)] text-xl font-medium tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {about.closingStatement}
            </p>
          </motion.div>
        </div>

        {/* Exactly Three Supporting Bento Cards with Cursor Spotlight & Stagger */}
        <div className="mt-12 grid gap-5 sm:mt-16 md:grid-cols-3">
          {/* Education */}
          <TextReveal delay={0} y={28}>
            <CursorSpotlight className="h-full">
              <GlassCard interactive className="flex h-full flex-col p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--surface-elevated)] text-[var(--accent-text)]">
                  <GraduationCap className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="text-xs font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                  Education
                </h3>
                <p className="mt-3 font-[family-name:var(--font-heading)] text-base font-semibold leading-snug text-[var(--text-primary)]">
                  {about.education.institution}
                </p>
                <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                  {about.education.degree}
                </p>
                <p className="mt-auto pt-4 text-xs font-medium text-[var(--text-secondary)]">
                  {about.education.period}
                </p>
              </GlassCard>
            </CursorSpotlight>
          </TextReveal>

          {/* Interests */}
          <TextReveal delay={0.1} y={28}>
            <CursorSpotlight className="h-full">
              <GlassCard interactive className="flex h-full flex-col p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--surface-elevated)] text-[var(--accent-text)]">
                  <Compass className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="text-xs font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                  Interests
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[var(--text-secondary)]">
                  {about.interests.map((interest) => (
                    <li key={interest} className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </CursorSpotlight>
          </TextReveal>

          {/* Learning Approach */}
          <TextReveal delay={0.2} y={28}>
            <CursorSpotlight className="h-full">
              <GlassCard interactive className="flex h-full flex-col p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--surface-elevated)] text-[var(--accent-text)]">
                  <Hammer className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <h3 className="text-xs font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                  Learning Approach
                </h3>
                <p className="mt-3 font-[family-name:var(--font-heading)] text-xl font-semibold text-[var(--text-primary)]">
                  {about.learningApproach}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Turning theory into working prototypes, debugging carefully, and
                  refining with every iteration.
                </p>
              </GlassCard>
            </CursorSpotlight>
          </TextReveal>
        </div>
      </div>
    </section>
  );
}
