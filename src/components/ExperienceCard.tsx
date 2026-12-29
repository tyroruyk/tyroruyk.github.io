import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { formatDuration, type ExperienceEntry } from '../data/experience';

interface ExperienceCardProps {
  entry: ExperienceEntry;
  index?: number;
}

/**
 * Compact role card for the home page teaser: title, institution, dates and a
 * clamped summary. The full bullets live on /experience.
 */
const ExperienceCard = ({ entry, index = 0 }: ExperienceCardProps) => {
  const reduceMotion = useReducedMotion();
  const duration = formatDuration(entry.start, entry.end);
  const range = [entry.start, entry.end].filter(Boolean).join(' – ');

  const motionProps = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-30px' },
        transition: {
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1] as const,
          delay: Math.min(index, 8) * 0.04,
        },
      };

  return (
    <motion.article
      className="flex h-full flex-col rounded-2xl border border-border-subtle bg-card-bg p-5 card-hover sm:p-6"
      {...motionProps}
    >
      <h3 className="text-base font-bold leading-snug tracking-[-0.015em] text-text-primary sm:text-lg">
        {entry.title}
      </h3>

      {entry.link ? (
        <a
          href={entry.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft transition-colors hover:text-accent focus-visible:outline-none"
        >
          {entry.institution}
          <ArrowUpRight
            size={14}
            aria-hidden
            className="shrink-0 text-ink-faint transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-accent"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <p className="mt-1.5 text-sm font-medium text-ink-soft">{entry.institution}</p>
      )}

      {(range || duration) && (
        <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          {range && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-faint">
              <CalendarDays size={12} aria-hidden className="shrink-0 text-accent" />
              {range}
            </span>
          )}
          {duration && (
            <span className="rounded border border-border-subtle bg-deep-bg px-1.5 py-0.5 font-mono text-[10px] font-medium tabular-nums text-ink-muted">
              {duration}
            </span>
          )}
        </div>
      )}

      {entry.description && (
        <p className="mt-3.5 line-clamp-4 text-sm leading-relaxed text-ink-muted">
          {entry.description}
        </p>
      )}
    </motion.article>
  );
};

export default ExperienceCard;
