import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Facebook,
  Github,
  Globe,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Twitter,
  Trophy,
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
import ProjectCard from '../components/ProjectCard';
import TimelineItem from '../components/TimelineItem';
import Reveal from '../components/Reveal';
import { useBooted } from '../lib/boot';
import { profile } from '../data/profile';
import { socialLinks } from '../data/social';
import { projects } from '../data/projects';
import { experienceByRecency } from '../data/experience';
import { education } from '../data/education';
import { awards } from '../data/awards';
import { skills } from '../data/skills';
import { interest } from '../data/interests';

const roles = profile.title.split(' | ');

const researchInterests = profile.researchInterests;

const socialIcons = { Github, Linkedin, Twitter, Instagram, Facebook } as const;
type SocialIconKey = keyof typeof socialIcons;

const majorSocials = socialLinks.filter(({ major }) => major);

const interestIcons: Record<string, IconType> = {
  GiRoundBottomFlask,
  GiMusicalNotes,
  GiPaintBrush,
  GiBookCover,
  GiPhotoCamera,
  GiGamepadCross,
};

// Recency order keeps the teaser correct even if the source array drifts.
const featuredProjects = projects.filter((p) => p.featured);
const recentRoles = experienceByRecency.filter((e) => e.featured);

const easeOutEditorial = [0.22, 1, 0.36, 1] as const;

const primaryBtn =
  'inline-flex items-center justify-center gap-2 border border-text-primary bg-text-primary px-5 py-3 text-sm font-bold text-deep-bg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent';

const interestContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.08 },
  },
};

const interestCard: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: easeOutEditorial },
  },
};

const RoleTypewriter = () => {
  const [reduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(() => (reduceMotion ? roles.join(' · ') : ''));
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) return;

    const current = roles[roleIndex];
    const isComplete = text === current;

    const timeout = setTimeout(
      () => {
        if (!isDeleting && !isComplete) {
          setText(current.slice(0, text.length + 1));
        } else if (!isDeleting && isComplete) {
          setIsDeleting(true);
        } else if (isDeleting && text.length > 0) {
          setText(current.slice(0, text.length - 1));
        } else {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      },
      !isDeleting && isComplete ? 1600 : isDeleting ? 35 : 65,
    );

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex, reduceMotion]);

  return (
    <p className="mt-2.5 min-h-[1.25rem] text-sm font-medium text-ink-faint">
      <span>{text}</span>
      <span
        aria-hidden
        className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[0.15em] bg-accent animate-pulse"
      />
    </p>
  );
};

interface BlockAction {
  to: string;
  label: string;
  mobileLabel?: string;
}

interface BlockHeadingProps {
  title: string;
  accent: string;
  action?: BlockAction;
}

const BlockHeading = ({ title, accent, action }: BlockHeadingProps) => (
  <Reveal>
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <h2 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl">
        {title} <span className="text-accent">{accent}</span>
      </h2>

      {action && (
        <Link to={action.to} className={`${primaryBtn} hidden px-5 py-2.5 sm:inline-flex`}>
          {action.label}
          <ArrowRight size={16} aria-hidden />
        </Link>
      )}
    </div>
  </Reveal>
);

interface BlockProps extends BlockHeadingProps {
  id?: string;
  children: ReactNode;
}

const Block = ({ id, title, accent, action, children }: BlockProps) => (
  <div id={id} className="py-10 sm:py-14">
    <BlockHeading title={title} accent={accent} action={action} />

    {children}

    {action && (
      <Reveal delay={0.2}>
        <div className="mt-8 sm:hidden">
          <Link to={action.to} className={`${primaryBtn} w-full`}>
            {action.mobileLabel ?? action.label}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </Reveal>
    )}
  </div>
);

const ProfileBlock = () => (
  <div id="about" className="py-10 sm:py-14">
    <Reveal>
      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16">
        {/* Left column: greeting, typed roles, statement, CTAs */}
        <div>
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-5xl">
            Hi, this is <span className="text-accent">Avishek</span>
          </h2>

          <RoleTypewriter />

          <p className="mt-6 text-xl font-bold leading-snug text-text-primary sm:text-2xl">
            {profile.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/projects" className={primaryBtn}>
              Explore Projects
              <ArrowRight size={16} aria-hidden />
            </Link>
            <Link
              to="/curriculum-vitae"
              className="inline-flex items-center gap-2 border border-border-subtle px-5 py-3 text-sm font-bold text-text-primary transition-colors hover:border-text-primary"
            >
              <Download size={16} aria-hidden />
              View CV
            </Link>
          </div>
        </div>

        {/* Right column: bio, research badges, socials, contact */}
        <div className="lg:pt-1">
          <p className="leading-relaxed text-ink-muted">{profile.bio}</p>

          <div className="mt-6">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-text-primary">
              Research interests
            </p>
            <ul className="flex flex-wrap gap-2">
              {researchInterests.map((item) => (
                <li
                  key={item}
                  className="border border-border-subtle bg-card-bg px-3 py-1 text-xs font-medium text-ink-soft"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            {socialLinks.map(({ key, label, href }) => {
              const Icon = socialIcons[key as SocialIconKey] ?? Globe;
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="text-ink-muted transition-colors hover:text-accent"
                >
                  <Icon size={20} aria-hidden />
                </a>
              );
            })}
            <Link
              to="/contact"
              aria-label="Contact"
              title="Contact"
              className="inline-flex items-center justify-center border border-border-subtle px-2.5 py-1.5 text-text-primary transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
            >
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-sm text-ink-muted">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 hover:text-accent"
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
      </div>
    </Reveal>
  </div>
);

const ProjectsBlock = () => (
  <Block
    title="Selected"
    accent="Projects"
    action={{ to: '/projects', label: 'View All', mobileLabel: 'View All Projects' }}
  >
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {featuredProjects.map((project, idx) => (
        <ProjectCard
          key={project.name}
          project={project}
          index={idx}
        />
      ))}
    </div>
  </Block>
);

const ExperienceBlock = () => (
  <Block
    title="Recent"
    accent="Roles"
    action={{ to: '/experience', label: 'Full Timeline' }}
  >
    <div className="relative pl-1">
      {recentRoles.map((entry, idx) => (
        <TimelineItem
          key={`${entry.institution}-${entry.title}`}
          entry={entry}
          isLast={idx === recentRoles.length - 1}
          index={idx}
        />
      ))}
    </div>
  </Block>
);

const CredentialsBlock = () => (
  <div className="grid py-10 sm:py-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
    <div id="education">
      <BlockHeading title="Academic" accent="Background" />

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
                  <p className="mt-1.5 text-sm font-medium text-ink-soft">{ed.institution}</p>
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
      <BlockHeading title="Awards &" accent="Recognition" />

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
                  <p className="mt-1.5 text-sm font-medium text-accent">{award.organization}</p>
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
);

const SkillsBlock = () => (
  <Block id="skills" title="Technical" accent="Capabilities">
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
              {s.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border-subtle bg-deep-bg px-2.5 py-1 text-xs font-medium text-ink-muted transition-colors hover:border-accent/50 hover:text-text-primary"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </Block>
);

const InterestsBlock = () => (
  <Block id="interests" title="Interests &" accent="Hobbies">
    <motion.div
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      variants={interestContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
    >
      {interest.map((it) => {
        const Icon = interestIcons[it.icon];
        return (
          <motion.div
            key={it.title}
            variants={interestCard}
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
  </Block>
);

const ContactBlock = () => (
  <div id="contact" className="py-10 sm:py-14">
    <Reveal>
      <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-border-subtle bg-card-bg px-6 py-10 sm:px-10 sm:py-14 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-text-primary sm:text-5xl">
            Have an idea? Let&apos;s make it <span className="text-accent">real.</span>
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
            Always open to discussing new projects, research collaborations, or opportunities.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-ink-faint transition-colors hover:text-accent"
          >
            {profile.email}
            <ArrowUpRight size={13} aria-hidden />
          </a>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-2 border border-text-primary bg-text-primary px-6 py-3 text-sm font-bold text-deep-bg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-bg"
          >
            <Mail size={16} aria-hidden />
            Get in touch
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 border border-border-subtle px-6 py-3 text-sm font-bold text-text-primary transition-colors hover:border-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-bg"
          >
            Find me on socials
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </Reveal>
  </div>
);

const HeroBlock = () => {
  // Hold the entrance until the boot splash lifts, so the hero animates into view.
  const booted = useBooted();

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative -mt-23 flex min-h-dvh pt-23 text-text-primary overflow-hidden">
        {/* In dark mode the suit would sink into the page, so lift the portrait off it. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 mx-auto hidden h-[70%] w-full max-w-3xl bg-[radial-gradient(ellipse_at_bottom,var(--color-accent-muted),transparent_65%)] dark:block"
        />
        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 text-center">
          <div className="relative mt-auto flex flex-col">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={booted ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.7, ease: easeOutEditorial }}
              className="pointer-events-none select-none absolute inset-x-0 top-4 sm:top-6 z-0 text-[clamp(3.75rem,19vw,17rem)] font-extrabold leading-[0.85] tracking-[-0.06em]"
            >
              <span className="block">Avishek</span>{' '}
              <span className="block text-accent">Dutta</span>
            </motion.h1>

            <motion.img
              src="/avishek-hero.png"
              alt="Avishek Dutta"
              draggable={false}
              initial={{ opacity: 0, y: 36, scale: 0.985 }}
              animate={booted ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 36, scale: 0.985 }}
              transition={{ duration: 0.85, delay: 0.12, ease: easeOutEditorial }}
              className="pointer-events-none relative z-10 mx-auto h-[clamp(20rem,56dvh,36rem)] sm:h-[clamp(22rem,62dvh,40rem)] lg:h-[calc(100dvh-7rem)] w-full select-none object-contain object-bottom [mask-image:linear-gradient(to_top,transparent_0%,rgb(0_0_0/0.08)_5%,rgb(0_0_0/0.3)_10%,rgb(0_0_0/0.65)_15%,rgb(0_0_0/0.9)_20%,black_25%)]"
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={booted ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.28, ease: easeOutEditorial }}
              className="relative z-20 mx-auto mt-3 max-w-xs sm:max-w-md lg:absolute lg:inset-x-auto lg:bottom-10 lg:left-0 lg:mt-0 lg:max-w-60 lg:text-left"
            >
              <p className="text-base font-bold leading-snug sm:text-lg lg:text-[1.35rem] lg:leading-snug">
                <span className="block">I love to build.</span>
                <span className="block">Products that feel alive.</span>
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={booted ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.36, ease: easeOutEditorial }}
            className="z-30 mx-auto mb-auto flex w-full flex-row flex-wrap items-center justify-center gap-x-5 gap-y-3 pt-4 pb-8 lg:absolute lg:bottom-10 lg:right-6 lg:left-auto lg:mb-0 lg:w-auto lg:max-w-60 lg:flex-col lg:items-end lg:gap-3.5 lg:py-0"
          >
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 lg:justify-end">
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="text-ink-muted transition-transform duration-200 hover:-translate-y-0.5 hover:text-accent"
              >
                <Mail size={20} />
              </a>
              {majorSocials.map(({ href, label, key }) => {
                const Icon = socialIcons[key as SocialIconKey];
                if (!Icon) return null;
                return (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="text-ink-muted transition-transform duration-200 hover:-translate-y-0.5 hover:text-accent"
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
            <Link to="/projects" className={`${primaryBtn} px-6`}>
              <span className="inline-flex items-center gap-1.5 lg:hidden">
                Works
                <ArrowRight size={16} aria-hidden="true" />
              </span>
              <span className="hidden lg:inline">View my work</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  );
};

const Home = () => (
  <>
    <HeroBlock />
    <section className="text-text-primary">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ProfileBlock />
        <ProjectsBlock />
        <ExperienceBlock />
        <CredentialsBlock />
        <SkillsBlock />
        <InterestsBlock />
        <ContactBlock />
      </div>
    </section>
  </>
);

export default Home;
