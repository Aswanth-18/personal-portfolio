import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Download, FileText, Mail } from 'lucide-react';
import { profile, socialLinks } from '../data/profile';
import { CursorSpotlight } from '../components/effects/CursorSpotlight';
import { MagneticButton } from '../components/effects/MagneticButton';
import { TextReveal } from '../components/effects/TextReveal';
import { Button } from '../components/ui/Button';
import { GlassCard } from '../components/ui/GlassCard';
import { SocialIcon } from '../components/ui/SocialIcons';

/**
 * Let's build something meaningful — Editorial Contact Section.
 * Mailto + copy-email button + actual social links + View/Download résumé.
 * No contact form, no public phone number, no backend.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const temp = document.createElement('textarea');
      temp.value = profile.contact.email;
      temp.setAttribute('readonly', '');
      temp.style.position = 'absolute';
      temp.style.left = '-9999px';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <CursorSpotlight>
            <GlassCard className="px-6 py-12 text-center sm:px-12 sm:py-16">
            <TextReveal delay={0} y={24}>
              <p className="text-xs font-medium tracking-[0.18em] text-[var(--accent-text)] uppercase">
                Contact
              </p>
              <h2
                id="contact-heading"
                className="mx-auto mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.03em] text-[var(--text-primary)] sm:text-5xl"
              >
                {profile.contact.heading}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {profile.contact.availability}
              </p>
            </TextReveal>

            {/* Prominent Email Interaction */}
            <TextReveal delay={0.1} y={22}>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${profile.contact.email}`}
                data-cursor="interactive"
                className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-[var(--glass-border-hover)] bg-[var(--surface-elevated)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)] sm:text-base"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-text)]" strokeWidth={1.8} aria-hidden="true" />
                <span className="truncate">{profile.contact.email}</span>
              </a>

              <Button
                variant="secondary"
                size="md"
                onClick={handleCopyEmail}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent-text)]" strokeWidth={2} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </Button>
            </div>
            </TextReveal>

            <span className="sr-only" role="status" aria-live="polite">
              {copied ? 'Email address copied to clipboard.' : ''}
            </span>

            {/* Social Links (GitHub, LinkedIn, Instagram, LeetCode) */}
            <TextReveal delay={0.18} y={22}>
              <div
                className="mt-9 flex flex-wrap items-center justify-center gap-3"
                aria-label="Social and profile links"
              >
                {socialLinks
                  .filter((item) => item.url)
                  .map((social) => (
                    <CursorSpotlight key={social.id} className="inline-flex rounded-xl">
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.label} (opens in a new tab)`}
                        title={social.label}
                        data-cursor="interactive"
                        className="glass-icon-btn h-11 gap-2 rounded-xl px-4 text-xs font-medium sm:text-sm"
                      >
                        <SocialIcon id={social.id} className="h-4 w-4 shrink-0" />
                        <span>{social.label}</span>
                      </a>
                    </CursorSpotlight>
                  ))}
              </div>
            </TextReveal>

            {/* Centralized Magnetic Resume Actions */}
            <TextReveal delay={0.26} y={22}>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 border-t border-[var(--border)] pt-9 sm:flex-row sm:gap-4">
                <MagneticButton className="w-full sm:w-auto">
                  <Button
                    as="a"
                    href={profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="md"
                    className="w-full min-w-[188px] sm:w-auto"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-[var(--accent-text)]" strokeWidth={1.8} aria-hidden="true" />
                    View Resume
                  </Button>
                </MagneticButton>
                <MagneticButton className="w-full sm:w-auto">
                  <a
                    href={profile.resumePath}
                    download="Aswanthamudan_S_Resume.pdf"
                    data-cursor="interactive"
                    className="btn-golden-gloss inline-flex w-full min-w-[188px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-[-0.01em] whitespace-nowrap cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--focus-ring)] sm:w-auto"
                  >
                    <Download className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                    Download Resume
                  </a>
                </MagneticButton>
              </div>
            </TextReveal>
            </GlassCard>
          </CursorSpotlight>
        </motion.div>
      </div>
    </section>
  );
}
