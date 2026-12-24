import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDownAZ,
  ArrowRight,
  FilterX,
  Globe,
  Layers,
  Sparkles,
  Star,
} from 'lucide-react';
import { disciplines, isLive, projects } from '../data/projects';
import ProjectCard from './ProjectCard';

const liveCount = projects.filter(isLive).length;

const stats: { label: string; value: string; icon: LucideIcon }[] = [
  { label: 'Projects', value: String(projects.length), icon: Layers },
  { label: 'Live & deployed', value: String(liveCount), icon: Globe },
  { label: 'Disciplines', value: String(disciplines.length), icon: Sparkles },
];

const easeOutEditorial = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOutEditorial } },
};

const ALL = 'All';

type SortMode = 'curated' | 'az';

const SORTS: { id: SortMode; label: string; icon: LucideIcon }[] = [
  { id: 'curated', label: 'Curated', icon: Star },
  { id: 'az', label: 'A–Z', icon: ArrowDownAZ },
];

const ProjectGrid = () => {
  const reduceMotion = useReducedMotion();
  const [activeTag, setActiveTag] = useState<string>(ALL);
  const [sort, setSort] = useState<SortMode>('curated');

  const filtered = useMemo(() => {
    const matches = projects.filter(
      (project) => activeTag === ALL || project.tags?.includes(activeTag)
    );

    if (sort === 'curated') return matches;
    return [...matches].sort((a, b) => a.name.localeCompare(b.name));
  }, [activeTag, sort]);

  const motionProps = reduceMotion
    ? {}
    : { variants: container, initial: 'hidden' as const, animate: 'visible' as const };
  const itemVariants = reduceMotion ? undefined : item;

  const clearFilters = () => setActiveTag(ALL);

  return (
    <section className="hero-bleed relative overflow-x-clip border-b border-border-subtle text-text-primary">
      <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6 pb-24 pt-16 sm:pt-20">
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
              Things I&apos;ve <span className="text-accent">Built</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              Platforms, engines, and tools shipped for events, research, and curiosity.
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

        {/* Filters */}
        <motion.div {...motionProps} className="mt-8">
          <div className="flex flex-wrap gap-1.5">
            {[{ name: ALL, count: projects.length }, ...disciplines].map(({ name, count }) => {
              const active = activeTag === name;
              return (
                <button
                  key={name}
                  type="button"
                  onClick={() => setActiveTag(name)}
                  aria-pressed={active}
                  className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none ${
                    active
                      ? 'border-accent/60 bg-accent/10 text-accent'
                      : 'border-border-subtle bg-card-bg text-ink-muted hover:border-text-primary hover:text-text-primary'
                  }`}
                >
                  {name}
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active ? 'text-accent' : 'text-ink-faint'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Result count + sort */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-xs text-ink-faint">
            Showing <span className="font-mono tabular-nums text-ink-muted">{filtered.length}</span> of{' '}
            <span className="font-mono tabular-nums text-ink-muted">{projects.length}</span> projects
            {activeTag !== ALL && <span className="text-ink-faint">· {activeTag}</span>}
          </p>

          <div
            role="group"
            aria-label="Sort projects"
            className="inline-flex items-center gap-0.5 rounded-full border border-border-subtle bg-card-bg p-0.5"
          >
            {SORTS.map(({ id, label, icon: Icon }) => {
              const active = sort === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSort(id)}
                  aria-pressed={active}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition-colors focus-visible:outline-none ${
                    active ? 'bg-accent/10 text-accent' : 'text-ink-faint hover:text-ink-soft'
                  }`}
                >
                  <Icon size={12} aria-hidden />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={idx}
                highlighted={activeTag !== ALL && project.tags?.includes(activeTag)}
                activeTag={activeTag !== ALL ? activeTag : undefined}
                showFeatured
              />
            ))}
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border-subtle bg-card-bg px-6 py-16 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-deep-bg text-ink-faint">
              <FilterX size={20} aria-hidden />
            </span>
            <h2 className="mt-4 text-base font-bold text-text-primary">No matching projects</h2>
            <p className="mt-1 max-w-sm text-sm leading-relaxed text-ink-faint">
              Nothing lines up with that discipline. Clear the filter to see everything again.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 inline-flex cursor-pointer items-center gap-2 border border-text-primary px-4 py-2 text-sm font-bold text-text-primary transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Closing CTA */}
        <motion.div {...motionProps} className="mt-14">
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-subtle bg-card-bg px-6 py-8 sm:flex-row sm:items-center sm:px-10 sm:py-10"
          >
            <div>
              <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-text-primary sm:text-3xl">
                Something here worth talking about?
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-faint">
                Happy to walk through the architecture, trade-offs, and what I&apos;d do differently next time.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className="inline-flex cursor-pointer items-center gap-2 border border-text-primary bg-text-primary px-6 py-3 text-sm font-bold text-deep-bg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none"
              >
                Get in touch
                <ArrowRight size={16} aria-hidden />
              </Link>
              <Link
                to="/experience"
                className="inline-flex cursor-pointer items-center gap-2 border border-border-subtle px-6 py-3 text-sm font-bold text-text-primary transition-colors hover:border-text-primary focus-visible:outline-none"
              >
                See the timeline
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectGrid;
