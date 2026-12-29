import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Download,
  Facebook,
  Github,
  Globe,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  Twitter,
} from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import ExperienceCard from '../components/ExperienceCard';
import StudioSpotlight from '../components/StudioSpotlight';
import Reveal from '../components/Reveal';
import { useBooted } from '../lib/boot';
import { profile } from '../data/profile';
import { socialLinks } from '../data/social';
import { projects } from '../data/projects';
import { experienceByRecency } from '../data/experience';
import { certifications } from '../data/certifications';

const roles = profile.title.split(' | ');

const socialIcons = { Github, Linkedin, Twitter, Instagram, Facebook } as const;
type SocialIconKey = keyof typeof socialIcons;

const majorSocials = socialLinks.filter(({ major }) => major);

// The home page is a teaser: a hand-picked trio, not the full shelf. Chosen for
// range (event scale, AI/ML, systems depth) and because all three are live.
const featuredProjectNames = [
  'NSU CEC Cybernauts 2026',
  'NSU Student Affairs Internal Management System',
  'CPawnX',
];
const featuredProjects = featuredProjectNames
  .map((name) => projects.find((p) => p.name === name))
  .filter((p): p is (typeof projects)[number] => Boolean(p));

// Same idea for roles: the three strongest lines on the CV.
const featuredInstitutions = [
  'North South University',
  'Office of Student Affairs, North South University',
  'NSU Computer & Engineering Club',
];
const featuredRoles = featuredInstitutions
  .map((institution) => experienceByRecency.find((e) => e.institution === institution))
  .filter((e): e is (typeof experienceByRecency)[number] => Boolean(e));

const easeOutEditorial = [0.22, 1, 0.36, 1] as const;

const primaryBtn =
  'inline-flex items-center justify-center gap-2 border border-text-primary bg-text-primary px-5 py-3 text-sm font-bold text-deep-bg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent';

const secondaryBtn =
  'inline-flex items-center justify-center gap-2 border border-border-subtle px-5 py-3 text-sm font-bold text-text-primary transition-colors hover:border-text-primary';

const currentRoles = experienceByRecency.filter((entry) => entry.end === 'Present').length;

/** Just the opening sentence: the full biography lives on /about. */
const bioLead = `${profile.bio.split('. ')[0].trim().replace(/\.$/, '')}.`;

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

interface IndexCard {
  to: string;
  label: string;
  title: string;
  blurb: string;
  icon: typeof Award;
  meta: string;
}

const indexCards: IndexCard[] = [
  {
    to: '/about',
    label: 'About',
    title: 'The longer story',
    blurb: 'Bio, research interests, education, awards, skills, and what I do off the clock.',
    icon: BookOpen,
    meta: `${profile.researchInterests.length} research areas`,
  },
  {
    to: '/projects',
    label: 'Projects',
    title: 'Things I’ve built',
    blurb: 'Platforms, engines, and tools shipped for events, research, and curiosity.',
    icon: Briefcase,
    meta: `${projects.length} projects`,
  },
  {
    to: '/experience',
    label: 'Experience',
    title: 'Where I’ve worked',
    blurb: 'Every role, newest first, from a creative studio to campus operations.',
    icon: GraduationCap,
    meta: `${experienceByRecency.length} roles · ${currentRoles} current`,
  },
  {
    to: '/certifications',
    label: 'Credentials',
    title: 'Licenses & certifications',
    blurb: 'A record of professional certifications, memberships, and verifiable references.',
    icon: Award,
    meta: `${certifications.length} credentials`,
  },
];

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

const IntroBlock = () => (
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
            <Link to="/curriculum-vitae" className={secondaryBtn}>
              <Download size={16} aria-hidden />
              View CV
            </Link>
          </div>
        </div>

        {/* Right column: short bio, research badges, socials, contact */}
        <div className="lg:pt-1">
          <p className="leading-relaxed text-ink-muted">{bioLead}</p>
          <Link
            to="/about"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-text-primary transition-colors hover:text-accent"
          >
            Read the full story
            <ArrowUpRight size={14} aria-hidden />
          </Link>

          <div className="mt-6">
            <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-text-primary">
              Research interests
            </p>
            <ul className="flex flex-wrap gap-2">
              {profile.researchInterests.slice(0, 5).map((item) => (
                <li
                  key={item}
                  className="border border-border-subtle bg-card-bg px-3 py-1 text-xs font-medium text-ink-soft"
                >
                  {item}
                </li>
              ))}
              {profile.researchInterests.length > 5 && (
                <li>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1 border border-border-subtle bg-card-bg px-3 py-1 text-xs font-medium text-ink-faint transition-colors hover:border-accent hover:text-accent"
                  >
                    +{profile.researchInterests.length - 5} more
                    <ArrowUpRight size={12} aria-hidden />
                  </Link>
                </li>
              )}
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
        </div>
      </div>
    </Reveal>
  </div>
);

const ProjectsTeaser = () => (
  <div className="border-t border-border-subtle py-10 sm:py-14">
    <Reveal>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl">
          Selected <span className="text-accent">Projects</span>
        </h2>

        <Link to="/projects" className={`${primaryBtn} hidden px-5 py-2.5 sm:inline-flex`}>
          View All
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </Reveal>

    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {featuredProjects.map((project, idx) => (
        <ProjectCard key={project.name} project={project} index={idx} />
      ))}
    </div>

    <Reveal delay={0.2}>
      <div className="mt-8 sm:hidden">
        <Link to="/projects" className={`${primaryBtn} w-full`}>
          View All Projects
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </Reveal>
  </div>
);

const ExperienceTeaser = () => (
  <div className="border-t border-border-subtle py-10 sm:py-14">
    <Reveal>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl">
            Where I&apos;ve <span className="text-accent">Worked</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
            A few of the roles behind the work. The rest of the timeline lives on its own page.
          </p>
        </div>

        <Link to="/experience" className={`${secondaryBtn} hidden shrink-0 px-5 py-2.5 sm:inline-flex`}>
          Full timeline
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </Reveal>

    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {featuredRoles.map((entry, idx) => (
        <ExperienceCard key={`${entry.institution}-${entry.title}`} entry={entry} index={idx} />
      ))}
    </div>

    <Reveal delay={0.2}>
      <div className="mt-8 sm:hidden">
        <Link to="/experience" className={`${secondaryBtn} w-full`}>
          Full timeline
          <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
    </Reveal>
  </div>
);

const ExploreBlock = () => (
  <div className="border-t border-border-subtle py-10 sm:py-14">
    <Reveal>
      <div className="mb-10">
        <h2 className="text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl">
          Explore the <span className="text-accent">rest</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
          The home page is just the front door. Everything else lives on its own page.
        </p>
      </div>
    </Reveal>

    <div className="grid gap-4 sm:grid-cols-2">
      {indexCards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <Reveal key={card.to} delay={idx * 0.06} className="h-full">
            <Link
              to={card.to}
              className="group flex h-full items-start gap-4 rounded-2xl border border-border-subtle bg-card-bg p-5 card-hover focus-visible:outline-none sm:p-6"
            >
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-deep-bg transition-colors duration-200 group-hover:border-accent/40 group-hover:bg-accent/10">
                <Icon
                  size={18}
                  className="text-ink-faint transition-colors duration-200 group-hover:text-accent"
                  aria-hidden
                />
              </span>

              <span className="min-w-0 flex-1">
                <span className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
                  {card.label}
                </span>
                <span className="mt-1 block text-base font-bold leading-snug tracking-[-0.015em] text-text-primary transition-colors group-hover:text-accent sm:text-lg">
                  {card.title}
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-ink-muted">
                  {card.blurb}
                </span>
                <span className="mt-3 block font-mono text-[11px] text-ink-faint tabular-nums">
                  {card.meta}
                </span>
              </span>

              <ArrowUpRight
                size={16}
                aria-hidden
                className="mt-0.5 shrink-0 text-ink-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              />
            </Link>
          </Reveal>
        );
      })}
    </div>
  </div>
);

const ContactStrip = () => (
  <div id="contact" className="border-t border-border-subtle py-10 sm:py-14">
    <Reveal>
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-text-primary sm:text-3xl">
            Have an idea? Let&apos;s make it <span className="text-accent">real.</span>
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink-muted">
            Always open to discussing new projects, research collaborations, or opportunities.
          </p>
        </div>

        <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-2 border border-text-primary bg-text-primary px-6 py-3 text-sm font-bold text-deep-bg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-bg"
          >
            <Mail size={16} aria-hidden />
            Get in touch
          </a>
          <Link to="/contact" className={`${secondaryBtn} px-6`}>
            Contact page
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </Reveal>
  </div>
);

const Home = () => (
  <>
    <HeroBlock />
    <section className="text-text-primary">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <IntroBlock />
        <StudioSpotlight />
        <ProjectsTeaser />
        <ExperienceTeaser />
        <ExploreBlock />
        <ContactStrip />
      </div>
    </section>
  </>
);

export default Home;
