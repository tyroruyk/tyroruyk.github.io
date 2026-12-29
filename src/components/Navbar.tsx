import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { profile } from '../data/profile';
import { useTheme } from '../lib/theme';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
  { to: '/certifications', label: 'Credentials' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const location = useLocation();
  const reduceMotion = useReducedMotion();
  const { theme, toggle: toggleTheme } = useTheme();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === location.pathname;

  const isActive = (path: string) => location.pathname === path;
  const close = () => setOpenPath(null);
  const toggle = () =>
    setOpenPath((current) => (current === location.pathname ? null : location.pathname));

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <nav
      aria-label="Main"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4"
    >
      <div className="pointer-events-auto relative z-10 mx-auto flex h-12 max-w-6xl items-stretch border border-border-subtle bg-deep-bg/92 backdrop-blur-md">
        {/* Wordmark cell */}
        <Link
          to="/"
          onClick={close}
          aria-label={`${profile.name}, home`}
          className="flex items-center border-r border-border-subtle px-4 text-base font-extrabold tracking-[-0.04em] text-text-primary sm:px-5"
        >
          {profile.name.split(' ')[0]}
          <span className="text-accent">.</span>
        </Link>

        {/* Desktop links: hairline-divided cells with top accent bar */}
        <div className="hidden flex-1 items-stretch lg:flex">
          {links.map(({ to, label }) => {
            const active = isActive(to);
            return (
              <Link
                key={to}
                to={to}
                aria-current={active ? 'page' : undefined}
                className={`relative flex items-center gap-1.5 border-r border-border-subtle px-4 text-xs font-bold uppercase tracking-[0.12em] transition-colors ${
                  active
                    ? 'bg-card-bg text-text-primary'
                    : 'text-ink-muted hover:bg-card-bg/60 hover:text-text-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-rail"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 460, damping: 36 }
                    }
                    className="absolute inset-x-0 top-0 h-[2px] bg-accent"
                  />
                )}
                <span>{label}</span>
              </Link>
            );
          })}
        </div>

        {/* Right utility cells */}
        <div className="ml-auto flex items-stretch">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            className="inline-flex w-12 cursor-pointer items-center justify-center border-l border-border-subtle text-text-primary transition-colors hover:bg-text-primary hover:text-deep-bg"
          >
            {theme === 'dark' ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
          </button>

          <Link
            to="/curriculum-vitae"
            className="hidden items-center gap-1.5 bg-text-primary px-4 text-xs font-bold uppercase tracking-[0.14em] text-deep-bg transition-colors hover:bg-accent hover:text-on-accent sm:inline-flex lg:border-l lg:border-border-subtle"
          >
            CV
            <ArrowUpRight size={14} aria-hidden />
          </Link>

          <button
            type="button"
            onClick={toggle}
            className="inline-flex w-12 cursor-pointer items-center justify-center border-l border-border-subtle text-text-primary transition-colors hover:bg-text-primary hover:text-deep-bg lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav-sheet"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              key="backdrop"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
              onClick={close}
              aria-label="Close menu"
              className="pointer-events-auto fixed inset-0 cursor-default bg-text-primary/25 backdrop-blur-[2px] lg:hidden"
            />
            <motion.div
              key="sheet"
              id="mobile-nav-sheet"
              initial={reduceMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
              transition={
                reduceMotion ? { duration: 0 } : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }
              }
              className="pointer-events-auto relative z-10 mx-auto mt-2 max-w-6xl border border-border-subtle bg-deep-bg lg:hidden"
            >
              <div className="divide-y divide-border-subtle">
                {links.map(({ to, label }) => {
                  const active = isActive(to);
                  return (
                    <Link
                      key={to}
                      to={to}
                      onClick={close}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between px-4 py-3.5 text-xs font-bold uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? 'bg-card-bg text-accent'
                          : 'text-ink-muted hover:bg-card-bg/60 hover:text-text-primary'
                      }`}
                    >
                      <span>{label}</span>
                      {active && <span className="h-1.5 w-1.5 bg-accent" aria-hidden />}
                    </Link>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 divide-x divide-border-subtle border-t border-border-subtle">
                <Link
                  to="/curriculum-vitae"
                  onClick={close}
                  className="flex items-center justify-center gap-1.5 bg-text-primary py-3 text-xs font-bold uppercase tracking-[0.14em] text-deep-bg transition-colors hover:bg-accent hover:text-on-accent"
                >
                  CV
                  <ArrowUpRight size={14} aria-hidden />
                </Link>
                <a
                  href={`mailto:${profile.email}`}
                  onClick={close}
                  className="flex items-center justify-center bg-card-bg py-3 text-xs font-bold uppercase tracking-[0.14em] text-text-primary transition-colors hover:text-accent"
                >
                  Email
                </a>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex cursor-pointer items-center justify-center gap-1.5 bg-card-bg py-3 text-xs font-bold uppercase tracking-[0.14em] text-text-primary transition-colors hover:text-accent"
                >
                  {theme === 'dark' ? <Sun size={14} aria-hidden /> : <Moon size={14} aria-hidden />}
                  {theme === 'dark' ? 'Light' : 'Dark'}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
