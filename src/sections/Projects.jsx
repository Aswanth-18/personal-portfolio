import { motion } from 'motion/react';
import { projectsContent } from '../data/projects';
import { CursorSpotlight } from '../components/effects/CursorSpotlight';
import { GlassCard } from '../components/ui/GlassCard';

/**
 * Distinct abstract placeholder artwork for the four Coming Soon project slots.
 * Uses lightweight SVG geometric compositions aligned with Midnight/Ivory Gold.
 */
function ProjectArtwork({ index }) {
  switch (index) {
    case '01':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="proj-grad-1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.30" />
              <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#proj-grad-1)" />
          <circle cx="155" cy="110" r="68" fill="none" stroke="var(--accent)" strokeOpacity="0.48" strokeWidth="1.2" />
          <circle cx="245" cy="110" r="68" fill="none" stroke="var(--accent)" strokeOpacity="0.28" strokeWidth="1.2" strokeDasharray="6 6" />
          <circle cx="200" cy="110" r="4" fill="var(--accent)" />
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="proj-grad-2" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#proj-grad-2)" />
          <path d="M40 175 L140 65 L235 145 L355 48" fill="none" stroke="var(--accent)" strokeOpacity="0.52" strokeWidth="1.4" />
          <path d="M40 190 L155 95 L255 162 L365 78" fill="none" stroke="var(--accent)" strokeOpacity="0.24" strokeWidth="1" />
          <circle cx="140" cy="65" r="4.5" fill="var(--accent)" />
          <circle cx="235" cy="145" r="3.5" fill="var(--accent)" fillOpacity="0.7" />
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="proj-grad-3" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--accent-secondary)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#proj-grad-3)" />
          <rect x="112" y="42" width="176" height="136" rx="18" fill="none" stroke="var(--accent)" strokeOpacity="0.38" strokeWidth="1.2" />
          <rect x="138" y="68" width="124" height="84" rx="12" fill="none" stroke="var(--accent)" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="5 5" />
          <line x1="80" y1="110" x2="320" y2="110" stroke="var(--accent)" strokeOpacity="0.22" strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="proj-grad-4" x1="0.5" y1="0" x2="0.5" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
              <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect width="400" height="220" fill="url(#proj-grad-4)" />
          <polygon points="200,32 300,178 100,178" fill="none" stroke="var(--accent)" strokeOpacity="0.48" strokeWidth="1.3" />
          <polygon points="200,66 268,164 132,164" fill="none" stroke="var(--accent)" strokeOpacity="0.26" strokeWidth="1" />
          <circle cx="200" cy="134" r="4" fill="var(--accent)" />
        </svg>
      );
  }
}

/**
 * Ideas brought to life — Temporary Four-Card Project Showcase.
 * Strictly placeholder Coming Soon entries stored in projects.js so future
 * real projects can be swapped in without modifying UI components.
 */
export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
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
            Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl"
          >
            {projectsContent.heading}
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {projectsContent.supportingText}
          </p>
        </motion.div>

        {/* Two-column desktop / single-column mobile grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projectsContent.items.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.62,
                delay: idx * 0.1,
                ease: [0.19, 1, 0.22, 1],
              }}
            >
              <CursorSpotlight className="h-full">
                <GlassCard
                  interactive
                  data-cursor="view"
                  className="flex h-full flex-col overflow-hidden"
                >
                  {/* Abstract placeholder artwork */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--glass-border)] bg-[var(--surface-elevated)]">
                    {project.thumbnail ? (
                      <img
                        src={project.thumbnail}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <ProjectArtwork index={project.index} />
                    )}

                    <span className="glass-pill absolute top-4 right-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium tracking-[0.08em] text-[var(--accent-text)] uppercase">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      {project.status}
                    </span>
                  </div>

                  {/* Card Footer */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <span className="font-[family-name:var(--font-heading)] text-xs font-medium tracking-[0.14em] text-[var(--text-secondary)]">
                        {project.index}
                      </span>
                      <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                        {project.title}
                      </h3>
                      {(project.shortDescription || project.description) && (
                        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {project.shortDescription || project.description}
                        </p>
                      )}
                    </div>

                    {/* Empty unavailable fields are intentionally not rendered */}
                    {project.technologies?.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--glass-border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </GlassCard>
              </CursorSpotlight>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
