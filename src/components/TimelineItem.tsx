import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { formatDuration, type ExperienceEntry } from '../data/experience';

interface TimelineItemProps {
  entry: ExperienceEntry;
  isLast?: boolean;
  index?: number;
}

const TimelineItem = ({ entry, isLast, index = 0 }: TimelineItemProps) => {
  const reduceMotion = useReducedMotion();
  const current = entry.end === 'Present';
  const duration = formatDuration(entry.start, entry.end);
  const range = [entry.start, entry.end].filter(Boolean).join(' – ');

  return (
    <motion.article
      className={`timeline-line relative pl-10 ${isLast ? '' : 'pb-6 sm:pb-8'}`}
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
        delay: Math.min(index, 6) * 0.05,
      }}
    >
      <span aria-hidden className="timeline-dot absolute left-0 top-5">
        {current && (
          <span className="absolute -inset-[3px] rounded-full border border-accent/40" />
        )}
      </span>

      <div className="rounded-2xl border border-border-subtle bg-card-bg p-5 card-hover sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
          <h3 className="text-base font-bold leading-snug tracking-[-0.015em] text-text-primary sm:text-lg">
            {entry.title}
          </h3>
          {current && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-accent">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              Current
            </span>
          )}
        </div>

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
          <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">{entry.description}</p>
        )}

        {entry.bullets && entry.bullets.length > 0 && (
          <ul className="mt-3 space-y-1.5">
            {entry.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
              >
                <span aria-hidden className="mt-[8px] h-1 w-1 shrink-0 rounded-full bg-accent" />
                {bullet}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.article>
  );
};

export default TimelineItem;
