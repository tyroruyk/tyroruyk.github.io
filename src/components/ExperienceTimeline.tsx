import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  Briefcase,
  CalendarRange,
  FileText,
  Mail,
  Radio,
  ShieldCheck,
} from 'lucide-react';
import { experienceByRecency, parsePoint, type ExperienceEntry } from '../data/experience';
import TimelineItem from './TimelineItem';

/** Grouped by the year a role started, preserving the recency order. */
const grouped = (() => {
  const map = new Map<number, ExperienceEntry[]>();
  for (const entry of experienceByRecency) {
    const year = parsePoint(entry.start)?.getFullYear() ?? 0;
    const bucket = map.get(year);
    if (bucket) bucket.push(entry);
    else map.set(year, [entry]);
  }
  return [...map.entries()];
})();

const previousYears = grouped.filter(([year]) => year > 0).map(([year]) => year);
const earliestYear = previousYears.length > 0 ? Math.min(...previousYears) : null;

const currentCount = experienceByRecency.filter((entry) => entry.end === 'Present').length;

const stats: { label: string; value: string; icon: LucideIcon }[] = [
  { label: 'Roles', value: String(experienceByRecency.length), icon: Briefcase },
  { label: 'Current', value: String(currentCount), icon: Radio },
  {
    label: 'Since',
    value: earliestYear !== null ? String(earliestYear) : '–',
    icon: CalendarRange,
  },
];

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const ExperienceTimeline = () => {
  const reduceMotion = useReducedMotion();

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
              Where I&apos;ve <span className="text-accent">Worked</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              Every role, newest first, from founding a studio to running technical operations for
              student organisations.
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

        {/* Timeline, grouped by start year */}
        <div className="mt-10 space-y-10">
          {grouped.map(([year, roles], groupIndex) => {
            const yearLabel = year > 0 ? String(year) : 'Earlier';
            const headingId = `experience-year-${yearLabel}`;

            return (
              <section key={yearLabel} aria-labelledby={headingId} className="space-y-3">
                <div className="flex items-center gap-3">
                  <h2
                    id={headingId}
                    className="font-mono text-xs tracking-[0.14em] text-accent tabular-nums"
                  >
                    {yearLabel}
                  </h2>
                  <span
                    aria-hidden
                    className="h-px flex-1 bg-gradient-to-r from-border-subtle to-transparent"
                  />
                  <span className="font-mono text-[10px] tracking-[0.14em] text-ink-faint uppercase">
                    {roles.length} {roles.length === 1 ? 'role' : 'roles'}
                  </span>
                </div>

                <div>
                  {roles.map((entry, idx) => (
                    <TimelineItem
                      key={`${entry.institution}-${entry.title}`}
                      entry={entry}
                      isLast={idx === roles.length - 1}
                      index={groupIndex + idx}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Closing CTA */}
        <motion.div {...motionProps} className="mt-14">
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-subtle bg-card-bg px-6 py-8 sm:flex-row sm:items-center sm:px-10 sm:py-10"
          >
            <div>
              <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-text-primary sm:text-3xl">
                Prefer it on one page?
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-faint">
                The CV collects this history alongside education, projects, and credentials.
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
              <Link
                to="/certifications"
                className="inline-flex cursor-pointer items-center gap-2 border border-border-subtle px-6 py-3 text-sm font-bold text-text-primary transition-colors hover:border-text-primary focus-visible:outline-none"
              >
                <ShieldCheck size={16} aria-hidden />
                Credentials
              </Link>
              <Link
                to="/contact"
                className="inline-flex cursor-pointer items-center gap-2 border border-border-subtle px-6 py-3 text-sm font-bold text-text-primary transition-colors hover:border-text-primary focus-visible:outline-none"
              >
                <Mail size={16} aria-hidden />
                Get in touch
                <ArrowRight size={15} aria-hidden />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
