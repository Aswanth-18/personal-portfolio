import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  GitBranch,
  Lightbulb,
  RotateCw,
  Sparkles,
  Trophy,
  Undo2,
  Workflow,
} from 'lucide-react';
import { skillsContent } from '../data/skills';
import { CursorSpotlight } from '../components/effects/CursorSpotlight';
import { GlassCard } from '../components/ui/GlassCard';
import { SocialIcon } from '../components/ui/SocialIcons';
import { cn } from '../utils/cn';

const FALLBACK_ICONS = {
  workflow: Workflow,
  sparkles: Sparkles,
  'git-branch': GitBranch,
  lightbulb: Lightbulb,
};

/**
 * Tools of the trade — Interactive 3D Flip-Card Technology Showcase.
 * Click (or press Enter/Space) on any card to flip 180° and read a concise
 * explanation of the technology. Resets flipped state when switching filters.
 */
export function Skills() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [flippedKey, setFlippedKey] = useState(null);

  const filteredSkills =
    activeFilter === 'all'
      ? skillsContent.items
      : skillsContent.items.filter((item) => item.category === activeFilter);

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    setFlippedKey(null);
  };

  const handleToggleFlip = (key) => {
    setFlippedKey((prev) => (prev === key ? null : key));
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 sm:mb-12"
        >
          <p className="text-xs font-medium tracking-[0.18em] text-[var(--accent-text)] uppercase">
            Skills
          </p>
          <h2
            id="skills-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl"
          >
            {skillsContent.heading}
          </h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            Click any card to explore what each technology is used for.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mb-8 flex flex-wrap gap-2 sm:mb-10"
        >
          {skillsContent.filters.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(filter.id)}
                data-cursor="interactive"
                className={cn(
                  'rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer sm:text-sm',
                  isSelected
                    ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] shadow-[0_8px_20px_-8px_var(--glow)]'
                    : 'border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]'
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Interactive 3D Flip-Card Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => {
              const cardKey = `${skill.category}-${skill.name}`;
              const isFlipped = flippedKey === cardKey;
              const FallbackIcon = FALLBACK_ICONS[skill.fallbackIcon] || Sparkles;

              return (
                <motion.div
                  layout
                  key={cardKey}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{
                    duration: 0.52,
                    delay: Math.min((idx % 4) * 0.08, 0.24),
                    ease: [0.19, 1, 0.22, 1],
                  }}
                  className="skill-flip-scene h-[176px] sm:h-[188px]"
                >
                  <button
                    type="button"
                    onClick={() => handleToggleFlip(cardKey)}
                    aria-pressed={isFlipped}
                    aria-label={
                      isFlipped
                        ? `${skill.name}: ${skill.explanation} Click to flip back.`
                        : `${skill.name}${skill.note ? ` (${skill.note})` : ''}. Click to explore.`
                    }
                    data-cursor="interactive"
                    className="group block h-full w-full rounded-2xl text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)]"
                  >
                    <div
                      className={cn(
                        'skill-flip-inner',
                        isFlipped && 'is-flipped'
                      )}
                    >
                      {/* Front Face with CursorSpotlight */}
                      <CursorSpotlight className="skill-flip-face skill-flip-front h-full w-full">
                        <GlassCard className="flex h-full w-full flex-col justify-between p-4 sm:p-5 group-hover:border-[var(--glass-border-hover)]">
                          <div className="flex w-full items-start justify-between gap-2">
                            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--surface-elevated)] text-[var(--accent-text)]">
                              {skill.icon ? (
                                <i
                                  className={cn(
                                    skill.icon,
                                    'text-2xl text-[var(--accent-text)]'
                                  )}
                                  aria-hidden="true"
                                />
                              ) : (
                                <FallbackIcon
                                  className="h-5 w-5"
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                              )}
                            </div>

                            <RotateCw
                              className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)] transition-all duration-300 group-hover:rotate-45 group-hover:text-[var(--accent-text)]"
                              strokeWidth={1.8}
                              aria-hidden="true"
                            />
                          </div>

                          <div>
                            <h3 className="text-sm font-semibold leading-snug text-[var(--text-primary)] sm:text-[0.95rem]">
                              {skill.name}
                            </h3>
                            <p className="mt-1 flex items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)]">
                              <span>{skill.note || skill.categoryLabel}</span>
                              <span className="font-medium text-[var(--accent-text)] opacity-80 transition-opacity group-hover:opacity-100">
                                Explore
                              </span>
                            </p>
                          </div>
                        </GlassCard>
                      </CursorSpotlight>

                      {/* Back Face with CursorSpotlight */}
                      <CursorSpotlight className="skill-flip-face skill-flip-back h-full w-full">
                        <GlassCard className="flex h-full w-full flex-col justify-between border-[var(--glass-border-hover)] p-4 sm:p-5">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="text-xs font-semibold tracking-[0.08em] text-[var(--accent-text)] uppercase">
                                {skill.name}
                              </h3>
                              <Undo2
                                className="h-3.5 w-3.5 shrink-0 text-[var(--accent-text)]"
                                strokeWidth={1.8}
                                aria-hidden="true"
                              />
                            </div>
                            <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-primary)] sm:text-[0.8rem]">
                              {skill.explanation}
                            </p>
                          </div>

                          <p className="text-[10px] font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                            Click to flip back
                          </p>
                        </GlassCard>
                      </CursorSpotlight>
                    </div>
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Distinct Competitive Programming Achievement Layout */}
        <div className="mt-12 sm:mt-16">
          <h3 className="mb-5 text-xs font-medium tracking-[0.18em] text-[var(--accent-text)] uppercase">
            Competitive Programming
          </h3>
          <div className="grid gap-5 md:grid-cols-2">
            {skillsContent.competitiveProgramming.map((item) => (
              <CursorSpotlight key={item.platform} className="h-full">
                <GlassCard
                  interactive
                  className="flex h-full items-start justify-between gap-4 p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--surface-elevated)] text-[var(--accent-text)]">
                      {item.platform === 'LeetCode' ? (
                        <SocialIcon id="leetcode" className="h-5 w-5" />
                      ) : (
                        <Trophy className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-medium tracking-[0.12em] text-[var(--text-secondary)] uppercase">
                        {item.platform}
                      </p>
                      <p className="mt-1 font-[family-name:var(--font-heading)] text-2xl font-semibold text-[var(--text-primary)]">
                        {item.highlight}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${item.platform} profile (opens in a new tab)`}
                      data-cursor="interactive"
                      className="glass-icon-btn h-9 w-9 shrink-0 rounded-full"
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    </a>
                  )}
                </GlassCard>
              </CursorSpotlight>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
