import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BrainCircuit, Code2, Cpu, Plus } from 'lucide-react';
import { servicesContent } from '../data/services';
import { cn } from '../utils/cn';

const SERVICE_ICONS = {
  'web-development': Code2,
  'ai-automation': BrainCircuit,
  'problem-solving': Cpu,
};

/**
 * Ideas meet execution — Interactive Editorial Accordion.
 * Contains exactly three categories; one item may be expanded at a time.
 */
export function Services() {
  const [expandedId, setExpandedId] = useState(servicesContent.items[0].id);

  const toggleItem = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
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
            Services
          </p>
          <h2
            id="services-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl"
          >
            {servicesContent.heading}
          </h2>
        </motion.div>

        {/* Editorial Accordion Rows */}
        <div className="border-t border-[var(--border)]">
          {servicesContent.items.map((item, idx) => {
            const isOpen = expandedId === item.id;
            const Icon = SERVICE_ICONS[item.id] || Code2;
            const panelId = `service-panel-${item.id}`;
            const triggerId = `service-trigger-${item.id}`;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.1,
                  ease: [0.19, 1, 0.22, 1],
                }}
                className="border-b border-[var(--border)] transition-colors duration-300"
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    data-cursor="interactive"
                    className={cn(
                      'group flex w-full items-center justify-between gap-4 py-7 text-left transition-colors duration-300 cursor-pointer sm:py-9',
                      isOpen
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-primary)] hover:text-[var(--accent-text)]'
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-4 sm:gap-8">
                      <span className="font-[family-name:var(--font-heading)] text-sm font-medium tracking-[0.1em] text-[var(--accent-text)] sm:text-base">
                        {item.index}
                      </span>
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--accent-text)] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
                        <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <span className="font-[family-name:var(--font-heading)] text-xl font-semibold tracking-[-0.025em] sm:text-3xl">
                        {item.title}
                      </span>
                    </div>

                    <span
                      className={cn(
                        'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] text-[var(--text-primary)] transition-all duration-300 group-hover:border-[var(--accent)] group-hover:text-[var(--accent-text)]',
                        isOpen && 'rotate-45 border-[var(--accent)] text-[var(--accent-text)]'
                      )}
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4" strokeWidth={1.9} />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="max-w-3xl pb-8 pl-0 sm:pb-10 sm:pl-[104px]">
                        <p className="text-sm leading-[1.8] text-[var(--text-secondary)] sm:text-base">
                          {item.summary}
                        </p>

                        {item.highlights && item.highlights.length > 0 && (
                          <div className="mt-5">
                            <p className="mb-3 text-[11px] font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
                              Key Areas
                            </p>
                            <ul className="grid gap-x-6 gap-y-2 text-sm text-[var(--text-primary)] sm:grid-cols-2">
                              {item.highlights.map((point) => (
                                <li key={point} className="flex items-center gap-2.5">
                                  <span
                                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                                    aria-hidden="true"
                                  />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
