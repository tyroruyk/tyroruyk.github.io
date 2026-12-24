import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, FileText } from 'lucide-react';
import { profile } from '../data/profile';

const CV_PATH = '/Avishek%20Dutta%20-%20CV.pdf';
const CV_FILE = decodeURIComponent(CV_PATH.split('/').pop() ?? 'CV.pdf');

const focusRing = 'rounded focus-visible:outline-none';

const CV = () => {
  const reduceMotion = useReducedMotion();
  const fade = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
      };

  return (
    <section className="hero-gradient hero-bleed relative overflow-hidden">
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-10 pt-16 sm:px-6 sm:pt-20">
        <header className="mb-8 border-b border-border-subtle pb-8">
          <h1 className="text-4xl font-extrabold tracking-[-0.035em] text-text-primary sm:text-6xl">
            Curriculum <span className="text-accent">Vitae</span>
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted sm:text-lg lg:whitespace-nowrap">
            The full record: experience, education, and credentials in one document.
          </p>
        </header>

        {/* Soft accent halo sitting behind the paper. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-64 max-w-4xl bg-accent-muted blur-3xl"
        />

        <motion.div {...fade} className="relative">
          <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-card-bg shadow-[var(--shadow-paper)]">
            <span
              aria-hidden
              className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
            />

            {/* Document chrome: the file, plus the only two actions that matter. */}
            <div className="flex items-center justify-between gap-2 border-b border-border-subtle px-3 py-2 sm:px-4">
              <div className="flex min-w-0 items-center gap-2">
                <FileText size={14} aria-hidden className="shrink-0 text-accent" />
                <span className="truncate font-mono text-[11px] tracking-[0.08em] text-ink-soft uppercase">
                  {CV_FILE}
                </span>
                <span className="hidden shrink-0 rounded-full border border-border-subtle px-1.5 py-px font-mono text-[9px] tracking-[0.12em] text-ink-faint uppercase sm:inline">
                  PDF
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={CV_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open the CV in a new tab"
                  className={`inline-flex cursor-pointer items-center gap-1.5 border border-border-subtle px-2.5 py-1.5 text-[11px] font-medium text-text-primary transition-colors hover:border-accent hover:text-accent sm:px-3 ${focusRing}`}
                >
                  <ArrowUpRight size={13} aria-hidden />
                  <span className="hidden sm:inline">Open</span>
                </a>
                <a
                  href={CV_PATH}
                  download
                  aria-label="Download the CV as a PDF"
                  className={`inline-flex cursor-pointer items-center gap-1.5 bg-text-primary px-2.5 py-1.5 text-[11px] font-medium text-deep-bg transition-colors hover:bg-accent sm:px-3 ${focusRing}`}
                >
                  <Download size={13} aria-hidden />
                  <span className="hidden sm:inline">Download</span>
                </a>
              </div>
            </div>

            <object
              data={CV_PATH}
              type="application/pdf"
              aria-label={`${profile.name}, Curriculum Vitae`}
              className="viewer-h block w-full bg-deep-bg"
            >
              {/* Shown when the browser cannot embed PDFs at all. */}
              <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
                <FileText size={22} aria-hidden className="text-accent" />
                <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
                  This browser can&rsquo;t display the PDF inline, but the document is still a click
                  away.
                </p>
                <a
                  href={CV_PATH}
                  download
                  className={`inline-flex cursor-pointer items-center gap-2 bg-text-primary px-4 py-2 text-sm font-medium text-deep-bg transition-colors hover:bg-accent ${focusRing}`}
                >
                  <Download size={15} aria-hidden />
                  Download the PDF
                </a>
              </div>
            </object>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CV;
