import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Facebook,
  Github,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Share2,
  Twitter,
} from 'lucide-react';
import { socialLinks } from '../data/social';
import { profile } from '../data/profile';

const socialIcons: Record<string, LucideIcon> = {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Facebook,
};

interface ContactMethod {
  key: string;
  label: string;
  value: string;
  note: string;
  href: string;
  icon: LucideIcon;
  external?: boolean;
  copyValue?: string;
}

const whatsappHref = `https://wa.me/${profile.phone.replace(/\D/g, '')}`;

const methods: ContactMethod[] = [
  {
    key: 'primary',
    label: 'Primary',
    value: profile.email,
    note: 'Best for projects and collaborations',
    href: `mailto:${profile.email}`,
    icon: Mail,
    copyValue: profile.email,
  },
  {
    key: 'academic',
    label: 'Academic',
    value: profile.academicEmail,
    note: 'For university and research correspondence',
    href: `mailto:${profile.academicEmail}`,
    icon: GraduationCap,
    copyValue: profile.academicEmail,
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    value: profile.phone,
    note: 'Quick questions and short conversations',
    href: whatsappHref,
    icon: MessageCircle,
    external: true,
  },
];

const stats: { label: string; value: string; icon: LucideIcon }[] = [
  { label: 'Channels', value: String(methods.length), icon: Mail },
  { label: 'Socials', value: String(socialLinks.length), icon: Share2 },
  { label: 'Timezone', value: 'UTC+6', icon: Clock },
];

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const Contact = () => {
  const reduceMotion = useReducedMotion();
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    },
    [],
  );

  const handleCopy = useCallback(async (value: string) => {
    try {
      if (!navigator.clipboard?.writeText) return;
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setCopiedValue(null), 2000);
    } catch {
      /* Clipboard can be blocked (insecure origin, permissions). Fail silently. */
    }
  }, []);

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
              Let&apos;s <span className="text-accent">Connect</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-3 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg"
            >
              Whether it&apos;s a project, a research collaboration, or just a conversation, I&apos;d
              love to hear from you.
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

        {/* Two-column body */}
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Direct lines */}
          <motion.div {...motionProps}>
            <motion.h2
              variants={itemVariants}
              className="mb-3 font-mono text-xs tracking-[0.14em] text-accent uppercase"
            >
              Direct lines
            </motion.h2>

            <motion.div
              variants={itemVariants}
              className="overflow-hidden rounded-2xl border border-border-subtle bg-card-bg card-hover"
            >
              <div className="divide-y divide-border-subtle">
                {methods.map((method) => {
                  const Icon = method.icon;
                  const isCopied = copiedValue === method.copyValue;

                  return (
                    <div
                      key={method.key}
                      className="group flex items-start gap-4 p-5 transition-colors hover:bg-deep-bg/60 sm:p-6"
                    >
                      <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-deep-bg text-accent transition-colors group-hover:border-accent/50">
                        <Icon size={18} aria-hidden />
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[10px] tracking-[0.14em] text-ink-faint uppercase">
                          {method.label}
                        </p>
                        <a
                          href={method.href}
                          {...(method.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="mt-1 block break-all text-base font-bold tracking-[-0.015em] text-text-primary transition-colors hover:text-accent focus-visible:outline-none sm:text-lg"
                        >
                          {method.value}
                        </a>
                        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                          {method.note}
                        </p>
                      </div>

                      {method.copyValue ? (
                        <button
                          type="button"
                          onClick={() => handleCopy(method.copyValue as string)}
                          aria-label={`Copy ${method.label.toLowerCase()} email address`}
                          className="mt-0.5 inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border border-border-subtle text-ink-faint transition-colors hover:border-text-primary hover:text-text-primary focus-visible:outline-none"
                        >
                          {isCopied ? (
                            <Check size={15} className="text-accent" aria-hidden />
                          ) : (
                            <Copy size={15} aria-hidden />
                          )}
                        </button>
                      ) : (
                        <a
                          href={method.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${method.label}`}
                          className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-border-subtle text-ink-faint transition-colors hover:border-text-primary hover:text-text-primary focus-visible:outline-none"
                        >
                          <ArrowUpRight size={15} aria-hidden />
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            <p aria-live="polite" className="sr-only">
              {copiedValue ? 'Copied to clipboard' : ''}
            </p>
          </motion.div>

          {/* Elsewhere */}
          <motion.div {...motionProps}>
            <motion.h2
              variants={itemVariants}
              className="mb-3 font-mono text-xs tracking-[0.14em] text-accent uppercase"
            >
              Elsewhere
            </motion.h2>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {socialLinks.map(({ href, label, key, description }) => {
                const Icon = socialIcons[key];
                if (!Icon) return null;

                return (
                  <motion.a
                    key={href}
                    variants={itemVariants}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 rounded-2xl border border-border-subtle bg-card-bg p-4 card-hover focus-visible:outline-none"
                  >
                    <Icon
                      size={17}
                      aria-hidden
                      className="mt-0.5 shrink-0 text-ink-faint transition-colors group-hover:text-accent"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-text-primary">{label}</span>
                      <span className="mt-0.5 block text-xs leading-relaxed text-ink-faint">
                        {description}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden
                      className="mt-0.5 shrink-0 text-ink-faint transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Closing CTA */}
        <motion.div {...motionProps} className="mt-14">
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border-subtle bg-card-bg px-6 py-8 sm:flex-row sm:items-center sm:px-10 sm:py-10"
          >
            <div>
              <h2 className="text-2xl font-extrabold tracking-[-0.025em] text-text-primary sm:text-3xl">
                Prefer email? It&apos;s one click away.
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-faint">
                No forms, no friction. Write directly and I&apos;ll get back to you.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex cursor-pointer items-center gap-2 border border-text-primary bg-text-primary px-6 py-3 text-sm font-bold text-deep-bg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none"
              >
                <Mail size={16} aria-hidden />
                Send an email
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex cursor-pointer items-center gap-2 border border-border-subtle px-6 py-3 text-sm font-bold text-text-primary transition-colors hover:border-text-primary focus-visible:outline-none"
              >
                <MessageCircle size={16} aria-hidden />
                WhatsApp
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
