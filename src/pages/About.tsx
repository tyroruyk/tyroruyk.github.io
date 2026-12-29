import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Mail,
  MapPin,
  Trophy,
  Wrench,
} from 'lucide-react';
import {
  GiBookCover,
  GiGamepadCross,
  GiMusicalNotes,
  GiPaintBrush,
  GiPhotoCamera,
  GiRoundBottomFlask,
} from 'react-icons/gi';
import type { IconType } from 'react-icons';
import Reveal from '../components/Reveal';
import { profile } from '../data/profile';
import { education } from '../data/education';
import { awards } from '../data/awards';
import { skills } from '../data/skills';
import { interest } from '../data/interests';

const interestIcons: Record<string, IconType> = {
  GiRoundBottomFlask,
  GiMusicalNotes,
  GiPaintBrush,
  GiBookCover,
  GiPhotoCamera,
  GiGamepadCross,
};

const skillCount = skills.reduce((total, group) => total + group.items.length, 0);

const stats: { label: string; value: string; icon: LucideIcon }[] = [
  { label: 'Research areas', value: String(profile.researchInterests.length), icon: BookOpen },
  { label: 'Skills', value: String(skillCount), icon: Wrench },
  { label: 'Awards', value: String(awards.length), icon: Trophy },
];

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const SectionHeading = ({
  eyebrow,
  title,
  accent,
}: {
  eyebrow?: string;
  title: string;
  accent: string;
}) => (
  <Reveal>
    <div className="mb-6">
      {eyebrow && (
        <p className="mb-2 font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-text-primary sm:text-3xl">
        {title} <span className="text-accent">{accent}</span>
      </h2>
    </div>
  </Reveal>
);

const About = () => {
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
              About <span className="text-accent">Me</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              The longer story: what I study, what I build, and what keeps me curious.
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

        {/* Bio + research interests */}
        <div className="grid gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
          <Reveal>
            <div>
              <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                Biography
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
                {profile.bio}
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-ink-muted">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                >
                  <Mail size={15} aria-hidden />
                  {profile.email}
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} aria-hidden />
                  {profile.location}
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div id="research-interests">
              <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">
                Research interests
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.researchInterests.map((entry) => (
                  <li
                    key={entry}
                    className="rounded-full border border-border-subtle bg-card-bg px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:border-accent/50 hover:text-text-primary"
                  >
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Education + awards */}
        <div className="grid border-t border-border-subtle py-10 sm:py-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
          <div id="education">
            <SectionHeading eyebrow="Education" title="Academic" accent="Background" />

            <div className="space-y-4">
              {education.map((ed, idx) => (
                <Reveal key={`${ed.institution}-${ed.degree}`} delay={idx * 0.06}>
                  <article className="group rounded-2xl border border-border-subtle bg-card-bg p-5 card-hover sm:p-6">
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-deep-bg transition-colors duration-200 group-hover:border-accent/40 group-hover:bg-accent/10">
                        <GraduationCap
                          size={18}
                          className="text-ink-faint transition-colors duration-200 group-hover:text-accent"
                          aria-hidden
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h3 className="text-base font-bold leading-snug tracking-[-0.015em] text-text-primary sm:text-lg">
                            {ed.degree}
                          </h3>
                          <span className="rounded border border-border-subtle bg-deep-bg px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-ink-muted">
                            {ed.range}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-ink-soft">
                          {ed.institution}
                        </p>
                        {ed.department && (
                          <p className="mt-0.5 text-xs text-ink-faint">{ed.department}</p>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div id="awards" className="mt-14 lg:mt-0">
            <SectionHeading eyebrow="Recognition" title="Awards &" accent="Honors" />

            <div className="space-y-4">
              {awards.map((award, idx) => (
                <Reveal key={award.title} delay={idx * 0.06}>
                  <article className="group rounded-2xl border border-border-subtle bg-card-bg p-5 card-hover sm:p-6">
                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-deep-bg transition-colors duration-200 group-hover:border-accent/40 group-hover:bg-accent/10">
                        <Trophy
                          size={18}
                          className="text-ink-faint transition-colors duration-200 group-hover:text-accent"
                          aria-hidden
                        />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h3 className="text-base font-bold leading-snug tracking-[-0.015em] text-text-primary sm:text-lg">
                            {award.title}
                          </h3>
                          <span className="rounded border border-border-subtle bg-deep-bg px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-ink-muted">
                            {award.date}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-medium text-accent">
                          {award.organization}
                        </p>
                        {award.description && (
                          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                            {award.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Skills */}
        <div id="skills" className="border-t border-border-subtle py-10 sm:py-14">
          <SectionHeading eyebrow="Toolkit" title="Technical" accent="Capabilities" />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s, ci) => (
              <Reveal key={s.category} delay={ci * 0.06} className="h-full">
                <div className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-card-bg p-5 card-hover sm:p-6">
                  <div className="mb-4 flex items-baseline justify-between gap-3">
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-text-primary transition-colors group-hover:text-accent">
                      {s.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {s.items.map((entry) => (
                      <span
                        key={entry}
                        className="rounded-full border border-border-subtle bg-deep-bg px-2.5 py-1 text-xs font-medium text-ink-muted transition-colors hover:border-accent/50 hover:text-text-primary"
                      >
                        {entry}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Interests & hobbies */}
        <div id="interests" className="border-t border-border-subtle py-10 sm:py-14">
          <SectionHeading eyebrow="Beyond the keyboard" title="Interests &" accent="Hobbies" />

          <motion.div
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
          >
            {interest.map((it) => {
              const Icon = interestIcons[it.icon];
              return (
                <motion.div
                  key={it.title}
                  variants={item}
                  className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-card-bg p-5 card-hover sm:p-6"
                >
                  {Icon && (
                    <span className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-deep-bg transition-colors duration-200 group-hover:border-accent/40 group-hover:bg-accent/10">
                      <Icon
                        size={22}
                        className="text-ink-faint transition-colors duration-200 group-hover:text-accent"
                        aria-hidden
                      />
                    </span>
                  )}
                  <h3 className="text-base font-bold leading-snug tracking-[-0.015em] text-text-primary transition-colors duration-200 group-hover:text-accent sm:text-lg">
                    {it.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{it.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Closing CTA */}
        <motion.div {...motionProps} className="border-t border-border-subtle pt-10 sm:pt-14">
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-subtle bg-card-bg px-6 py-8 sm:flex-row sm:items-center sm:px-10 sm:py-10"
          >
            <div>
              <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-text-primary sm:text-3xl">
                That&apos;s the short version.
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-faint">
                The CV has the rest: roles, education, and credentials on one page.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                to="/curriculum-vitae"
                className="inline-flex cursor-pointer items-center gap-2 border border-text-primary bg-text-primary px-6 py-3 text-sm font-bold text-deep-bg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none"
              >
                View the CV
              </Link>
              <Link
                to="/contact"
                className="inline-flex cursor-pointer items-center gap-2 border border-border-subtle px-6 py-3 text-sm font-bold text-text-primary transition-colors hover:border-text-primary focus-visible:outline-none"
              >
                Get in touch
                <ArrowRight size={16} aria-hidden />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
