import { ArrowUpRight, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { Project } from '../data/projects';
import { isLive } from '../data/projects';

/** Turn a project URL into a clean, human-readable label like "github.com / orbit". */
const formatDestination = (url: string) => {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    const segments = parsed.pathname
      .split('/')
      .filter(Boolean)
      .map((seg) => decodeURIComponent(seg).replace(/[-_]+/g, ' '));

    return segments.length > 0 ? `${host} · ${segments.join(' / ')}` : host;
  } catch {
    return null;
  }
};

interface ProjectCardProps {
  project: Project;
  index?: number;
  highlighted?: boolean;
  showFeatured?: boolean;
  activeTag?: string;
}

const ProjectCard = ({
  project,
  index = 0,
  highlighted = false,
  showFeatured = false,
  activeTag,
}: ProjectCardProps) => {
  const linkable = isLive(project);
  const reduceMotion = useReducedMotion();
  const destination = linkable ? formatDestination(project.url) : null;

  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-30px' },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const, delay: Math.min(index, 8) * 0.04 },
      };

  const body = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,var(--color-accent-muted),transparent_55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {showFeatured && project.featured && (
            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-accent">
              <Star size={10} aria-hidden className="shrink-0" />
              <span className="sr-only sm:not-sr-only">Featured</span>
            </span>
          )}
        </div>
      </div>

      <h3 className="relative mt-4 text-lg font-bold leading-snug tracking-[-0.015em] text-text-primary transition-colors group-hover:text-accent">
        {project.name}
        {linkable && <span className="sr-only"> (opens in a new tab)</span>}
      </h3>

      <p className="relative mt-2 line-clamp-4 text-sm leading-relaxed text-ink-muted">
        {project.desc}
      </p>

      {project.tags && project.tags.length > 0 && (
        <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-5">
          {project.tags.map((tag) => {
            const isMatch = tag === activeTag && highlighted;
            return (
              <li
                key={tag}
                className={`rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  isMatch
                    ? 'border-accent/30 bg-accent/10 text-accent'
                    : 'border-border-subtle bg-deep-bg text-ink-faint group-hover:text-ink-muted'
                }`}
              >
                {tag}
              </li>
            );
          })}
        </ul>
      )}

      {destination && (
        <p className="relative mt-4 flex items-center justify-between gap-2 pt-3 text-xs text-ink-faint transition-colors group-hover:text-ink-muted">
          <span className="truncate">{destination}</span>
          <ArrowUpRight
            size={13}
            aria-hidden
            className="shrink-0 text-ink-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </p>
      )}
    </>
  );

  const shell = [
    'group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-bg',
    highlighted ? 'border-accent/50 bg-card-bg' : 'border-border-subtle bg-card-bg',
  ].join(' ');

  return linkable ? (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${shell} cursor-pointer`}
      {...motionProps}
    >
      {body}
    </motion.a>
  ) : (
    <motion.div className={shell} {...motionProps}>
      {body}
    </motion.div>
  );
};

export default ProjectCard;

