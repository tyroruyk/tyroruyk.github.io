import { useSyncExternalStore } from 'react';

const SPLASH_ID = 'boot';
const HERO_SRC = '/avishek-hero.png';
/** Even on a hot cache the splash holds this long so it reads as a beat, not a blink. */
const MIN_SPLASH_MS = 450;
/** Never keep a visitor on the splash longer than this, even if a resource stalls. */
const MAX_WAIT_MS = 8000;
/** Keep in sync with the `#boot` transition in index.html. */
const FADE_MS = 450;

let started = false;
let booted = false;
const listeners = new Set<() => void>();

/** True once the splash has started lifting and entrance animations may play. */
export const isBooted = () => booted;

/** Subscribe to the moment the app is revealed (used by the hero entrance). */
export const subscribeBooted = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** React binding for the boot state, so entrance animations can wait for the splash. */
export const useBooted = () => useSyncExternalStore(subscribeBooted, isBooted, () => false);

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const whenLoad = () =>
  new Promise<void>((resolve) => {
    if (document.readyState === 'complete') {
      resolve();
      return;
    }
    window.addEventListener('load', () => resolve(), { once: true });
  });

const whenImageReady = (img: HTMLImageElement) => {
  if (typeof img.decode === 'function') {
    return img.decode().catch(() => undefined);
  }
  return new Promise<void>((resolve) => {
    if (img.complete) {
      resolve();
      return;
    }
    img.addEventListener('load', () => resolve(), { once: true });
    img.addEventListener('error', () => resolve(), { once: true });
  });
};

/** On the home route, hold the splash until the hero portrait has actually decoded. */
const whenHeroReady = async () => {
  const path = window.location.pathname;
  if (path !== '/' && path !== '/index.html') return;

  const img = document.querySelector<HTMLImageElement>(`img[src="${HERO_SRC}"]`);
  if (img) {
    await whenImageReady(img);
    return;
  }

  // Not mounted yet (rare): still wait on the resource the preload already started.
  const preloader = new Image();
  preloader.src = HERO_SRC;
  await whenImageReady(preloader);
};

const nextPaint = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });

const finish = () => {
  booted = true;

  document.documentElement.classList.add('booted');

  const splash = document.getElementById(SPLASH_ID);
  if (splash) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    splash.classList.add('is-hidden');
    splash.setAttribute('aria-hidden', 'true');
    if (reduced) {
      splash.remove();
    } else {
      window.setTimeout(() => splash.remove(), FADE_MS + 60);
    }
  }

  listeners.forEach((listener) => listener());
  listeners.clear();
};

/**
 * Lift the boot splash once the bundle, the window load event and (on home) the
 * hero portrait are all ready. Idempotent so React StrictMode / remounts are safe.
 */
export const revealApp = async () => {
  if (started) return;
  started = true;

  const startedAt = performance.now();

  await Promise.race([Promise.all([whenLoad(), whenHeroReady()]), delay(MAX_WAIT_MS)]);

  const remaining = MIN_SPLASH_MS - (performance.now() - startedAt);
  if (remaining > 0) await delay(remaining);

  // Let the app commit one frame behind the splash before the fade begins.
  await nextPaint();
  finish();
};
