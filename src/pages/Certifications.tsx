import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  Award,
  BadgeCheck,
  CalendarDays,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { certifications } from '../data/certifications';

interface Certification {
  name: string;
  issuer: string;
  date: string;
  credential?: string;
  url?: string;
}

const items = certifications as Certification[];

/** Newest-first data is already ordered, so grouping preserves that order. */
const grouped = (() => {
  const map = new Map<string, Certification[]>();
  for (const cert of items) {
    const year = cert.date.match(/\d{4}/)?.[0] ?? 'Earlier';
    const bucket = map.get(year);
    if (bucket) bucket.push(cert);
    else map.set(year, [cert]);
  }
  return [...map.entries()];
})();

const verifiable = items.filter((cert) => cert.url).length;
const issuerCount = new Set(items.map((cert) => cert.issuer)).size;

const stats: { label: string; value: string; icon: LucideIcon }[] = [
  { label: 'Credentials', value: String(items.length), icon: Award },
  { label: 'Issuers', value: String(issuerCount), icon: Layers },
  { label: 'Verifiable online', value: String(verifiable), icon: BadgeCheck },
];

/** Verifiability tier: an online record beats a printed ID, which beats neither. */
const iconFor = (cert: Certification): LucideIcon =>
  cert.url ? ShieldCheck : cert.credential ? BadgeCheck : Award;

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const Certifications = () => {
  const reduceMotion = useReducedMotion();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  const handleCopy = useCallback(async (value: string) => {
    try {
      if (!navigator.clipboard?.writeText) return;
      await navigator.clipboard.writeText(value);
      setCopiedId(value);
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      /* Clipboard can be blocked (insecure origin, permissions). Fail silently. */
    }
  }, []);

  const motionProps = reduceMotion
    ? {}
    : { variants: container, initial: 'hidden' as const, animate: 'visible' as const };
  const itemVariants = reduceMotion ? undefined : item;

  return (
    <section className="hero-bleed relative overflow-x-clip border-b border-border-subtle text-text-primary">
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pt-20">
        {/* Header */}
        <motion.div
          {...motionProps}
          className="flex flex-col gap-6 border-b border-border-subtle pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <motion.h1
              variants={itemVariants}
              className="text-4xl font-extrabold tracking-[-0.035em] text-text-primary sm:text-6xl"
            >
              Licenses &amp; <span className="text-accent">Certifications</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              A record of professional certifications, memberships, and credentials, each with a
              verifiable reference where one exists.
            </motion.p>
          </div>

          <motion.dl
            variants={itemVariants}
            className="grid shrink-0 grid-cols-3 divide-x divide-border-subtle overflow-hidden rounded-xl border border-border-subtle bg-card-bg"
          >
            {stats.map(({ label, value, icon: Icon }) => (
              <div key={label} className="px-4 py-3 text-center sm:px-5 sm:py-3.5">
                <dt className="flex items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                  <Icon size={12} className="shrink-0 text-accent" aria-hidden />
                  <span className="truncate">{label}</span>
                </dt>
                <dd className="mt-1 text-xl font-extrabold leading-none text-text-primary tabular-nums sm:text-2xl">
                  {value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Timeline, grouped by year */}
        <div className="mt-10 space-y-10">
          {grouped.map(([year, certs]) => {
            const headingId = `credentials-year-${year}`;

            return (
              <section key={year} aria-labelledby={headingId} className="space-y-3">
                {/* Year header */}
                <div className="flex items-center gap-3">
                  <h2
                    id={headingId}
                    className="font-mono text-xs tracking-[0.14em] text-accent tabular-nums"
                  >
                    {year}
                  </h2>
                  <span
                    aria-hidden
                    className="h-px flex-1 bg-gradient-to-r from-border-subtle to-transparent"
                  />
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink-faint uppercase">
                    {certs.length} {certs.length === 1 ? 'entry' : 'entries'}
                  </span>
                </div>

                <motion.div
                  {...motionProps}
                  className="overflow-hidden rounded-2xl border border-border-subtle bg-card-bg card-hover"
                >
                  <div className="divide-y divide-border-subtle">
                    {certs.map((cert) => {
                      const Icon = iconFor(cert);
                      const isCopied = cert.credential !== undefined && copiedId === cert.credential;

                      return (
                        <motion.div
                          key={cert.name}
                          variants={itemVariants}
                          className="group flex items-start gap-4 p-5 transition-colors hover:bg-deep-bg/60 sm:p-6"
                        >
                          <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-deep-bg text-accent transition-colors group-hover:border-accent/50">
                            <Icon size={18} aria-hidden />
                          </span>

                          <div className="min-w-0 flex-1">
                            <h3 className="text-base font-bold leading-snug tracking-[-0.015em] text-text-primary sm:text-lg">
                              {cert.name}
                            </h3>
                            <p className="mt-1.5 text-sm font-medium text-ink-soft">
                              {cert.issuer}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-faint">
                                <CalendarDays size={12} className="shrink-0 text-accent" aria-hidden />
                                {cert.date}
                              </span>

                              {cert.credential && (
                                <span className="inline-flex items-center gap-1.5">
                                  <span className="sr-only">Credential ID</span>
                                  <span
                                    aria-hidden
                                    className="rounded border border-border-subtle bg-deep-bg px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted"
                                  >
                                    ID
                                  </span>
                                  <span className="break-all font-mono text-[11px] text-ink-faint">
                                    {cert.credential}
                                  </span>
                                </span>
                              )}
                            </div>
                          </div>

                          {cert.url ? (
                            <a
                              href={cert.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Verify ${cert.name} on the issuer's site`}
                              className="mt-0.5 inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 border border-border-subtle px-3 text-xs font-bold text-ink-muted transition-colors hover:border-text-primary hover:text-text-primary focus-visible:outline-none"
                            >
                              <ExternalLink size={14} aria-hidden />
                              <span className="hidden sm:inline">Verify</span>
                            </a>
                          ) : cert.credential ? (
                            <button
                              type="button"
                              onClick={() => handleCopy(cert.credential as string)}
                              aria-label={`Copy credential ID for ${cert.name}`}
                              className="mt-0.5 inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-border-subtle text-ink-faint transition-colors hover:border-text-primary hover:text-text-primary focus-visible:outline-none"
                            >
                              {isCopied ? (
                                <Check size={15} className="text-accent" aria-hidden />
                              ) : (
                                <Copy size={15} aria-hidden />
                              )}
                            </button>
                          ) : (
                            <span
                              aria-hidden
                              className="mt-0.5 hidden shrink-0 border border-border-subtle px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-faint sm:inline-block"
                            >
                              Attended
                            </span>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              </section>
            );
          })}
        </div>

        <p aria-live="polite" className="sr-only">
          {copiedId ? 'Credential ID copied to clipboard' : ''}
        </p>

        {/* Closing CTA */}
        <motion.div {...motionProps} className="mt-14">
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-subtle bg-card-bg px-6 py-8 sm:flex-row sm:items-center sm:px-10 sm:py-10"
          >
            <div>
              <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-text-primary sm:text-3xl">
                Want the full record?
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-faint">
                Education, experience, and these credentials collected in one document.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                to="/curriculum-vitae"
                className="inline-flex cursor-pointer items-center gap-2 border border-text-primary bg-text-primary px-6 py-3 text-sm font-bold text-deep-bg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none"
              >
                <FileText size={16} aria-hidden />
                View the CV
              </Link>
              <a
                href="https://orcid.org/0000-0002-8328-8649"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 border border-border-subtle px-6 py-3 text-sm font-bold text-text-primary transition-colors hover:border-text-primary focus-visible:outline-none"
              >
                ORCID
                <ExternalLink size={15} aria-hidden />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
