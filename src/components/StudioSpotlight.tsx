import { ArrowUpRight, Boxes, Cpu, Github, Network, ShieldCheck } from 'lucide-react';
import Reveal from './Reveal';

const services = [
  'Brand identity',
  'Visual content',
  'Web platforms',
  'Software & apps',
  'Creative systems',
  'Partnerships',
];

const orbitPoints: { icon: typeof Cpu; title: string; body: string }[] = [
  {
    icon: ShieldCheck,
    title: 'Offline by design',
    body: 'Runs against local Ollama models with no telemetry and no account. Code, notes, and research never leave the machine.',
  },
  {
    icon: Network,
    title: 'Code Knowledge Graph',
    body: 'A silent Tree-Sitter index understands symbols and call paths across the workspace, so answers cite real code instead of guesses.',
  },
  {
    icon: Cpu,
    title: 'MCP servers & Agent Skills',
    body: 'Plug in any Model Context Protocol server and attach SKILL.md skills per message, so ORBIT drives the tools you already use.',
  },
];

/**
 * "Now building" spotlight: the studio (Ashen Arc) and its flagship open-source
 * product (ORBIT). This is the builder story, not a role card. It lives only on
 * the home page.
 */
const StudioSpotlight = () => (
  <div className="border-t border-border-subtle py-10 sm:py-14">
    <Reveal>
      <div className="mb-10">
        <p className="font-mono text-[11px] tracking-[0.14em] text-accent uppercase">Now building</p>
        <h2 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] sm:text-4xl">
          Building <span className="text-accent">Ashen Arc</span>
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
          An independent creative studio for brand, visual, and digital work, and the engineering
          arm behind ORBIT, an open-source, local-first desktop AI workspace.
        </p>
      </div>
    </Reveal>

    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      {/* Studio card */}
      <Reveal delay={0.06} className="h-full">
        <article className="flex h-full flex-col rounded-2xl border border-border-subtle bg-card-bg p-6 card-hover sm:p-8">
          <div>
            <p className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
              The studio
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold tracking-[-0.02em] text-text-primary sm:text-2xl">
              Ashen Arc
            </h3>
          </div>

          <p className="mt-1.5 text-sm font-medium text-ink-soft">
            Executive Director · Ashen Arc Labs
          </p>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            I lead an independent creative studio delivering brand identity, visual content, web
            platforms, and software applications, alongside ongoing client partnerships. Ashen Arc
            Labs is the engineering arm, building and shipping products in the open.
          </p>

          <ul className="mt-6 flex flex-wrap gap-1.5">
            {services.map((service) => (
              <li
                key={service}
                className="rounded-md border border-border-subtle bg-deep-bg px-2 py-0.5 text-[11px] font-medium text-ink-faint"
              >
                {service}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <a
              href="https://ashenarc.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-text-primary transition-colors hover:text-accent"
            >
              Visit ashenarc.com
              <ArrowUpRight
                size={15}
                aria-hidden
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </article>
      </Reveal>

      {/* ORBIT card */}
      <Reveal delay={0.12} className="h-full">
        <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-card-bg p-6 card-hover sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[10px] tracking-[0.14em] text-accent uppercase">
                Flagship · Ashen Arc Labs
              </p>
              <h3 className="mt-1.5 text-xl font-extrabold tracking-[-0.02em] text-text-primary sm:text-2xl">
                ORBIT
              </h3>
              <p className="mt-1 text-xs font-medium text-ink-faint">
                Open Recursive Base for Intelligent Tooling
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border-subtle bg-deep-bg px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">
              <Boxes size={11} aria-hidden className="text-accent" />
              Apache-2.0
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted">
            One light, fast desktop console for code, notes, and research. Local-first AI built
            with Tauri, Rust, and React, and published under an open-source license.
          </p>

          <ul className="mt-6 space-y-3.5">
            {orbitPoints.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-border-subtle bg-deep-bg">
                  <Icon size={14} aria-hidden className="text-accent" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold leading-snug text-text-primary">{title}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-ink-muted">{body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
            <span className="font-mono text-[11px] text-ink-faint">
              Tauri · Rust · React · v0.3.2
            </span>
            <a
              href="https://github.com/tyroruyk/orbit"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-text-primary transition-colors hover:text-accent"
            >
              <Github size={15} aria-hidden />
              Source on GitHub
              <ArrowUpRight
                size={15}
                aria-hidden
                className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </article>
      </Reveal>
    </div>
  </div>
);

export default StudioSpotlight;
