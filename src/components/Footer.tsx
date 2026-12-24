import { Link } from 'react-router-dom';
import {
  ArrowUp,
  ArrowUpRight,
  Facebook,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Twitter,
} from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import { socialLinks } from '../data/social';

const socialIcons = { Github, Linkedin, Twitter, Instagram, Facebook } as const;
type SocialIconKey = keyof typeof socialIcons;

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/certifications', label: 'Credentials' },
  { to: '/contact', label: 'Contact' },
];

const Footer = () => {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="relative border-t border-border-subtle py-16 sm:py-20 text-text-primary">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 border-b border-border-subtle pb-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <Link
              to="/"
              aria-label="Avishek Dutta, home"
              className="inline-flex items-baseline text-2xl font-extrabold tracking-[-0.04em] text-text-primary transition-colors hover:text-accent"
            >
              Avishek Dutta<span className="text-accent">.</span>
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-muted">
              Building scalable web applications, automating complex workflows, and exploring applied AI for real-world impact.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-faint">
              <a
                href="mailto:contact.avishekdutta@gmail.com"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <Mail size={13} className="text-accent" aria-hidden />
                contact.avishekdutta@gmail.com
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-accent" aria-hidden />
                Dhaka, Bangladesh
              </span>
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-text-primary">
              Navigate
            </h2>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-accent"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-text-primary">
              Elsewhere
            </h2>
            <ul className="space-y-2.5">
              {socialLinks.map(({ href, label, key }) => {
                const Icon = socialIcons[key as SocialIconKey] ?? Globe;
                return (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-accent"
                    >
                      <Icon
                        size={15}
                        className="text-ink-faint transition-colors group-hover:text-accent"
                        aria-hidden
                      />
                      <span>{label}</span>
                      <ArrowUpRight
                        size={12}
                        className="text-ink-faint/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-center font-mono text-xs text-ink-faint sm:text-left">
            &copy; {new Date().getFullYear()} Avishek Dutta. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
            }
            className="inline-flex cursor-pointer items-center gap-2 border border-text-primary bg-text-primary px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-deep-bg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 focus-visible:ring-offset-2 focus-visible:ring-offset-deep-bg"
          >
            Back to top
            <ArrowUp size={13} aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
