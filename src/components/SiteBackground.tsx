import { useEffect, useRef } from 'react';

const SPACING = 26;
const INFLUENCE = 130;
const DOT_RADIUS = 1.15;
const EASE = 0.14;

/** Turn a CSS colour token (hex or rgb()) into an "r, g, b" string for canvas. */
const parseColor = (value: string): string => {
  const raw = value.trim();

  if (raw.startsWith('#')) {
    const hex = raw.slice(1);
    const full =
      hex.length === 3
        ? hex
            .split('')
            .map((c) => c + c)
            .join('')
        : hex;
    const int = parseInt(full, 16);
    if (Number.isNaN(int)) return '128, 128, 128';
    return `${(int >> 16) & 255}, ${(int >> 8) & 255}, ${int & 255}`;
  }

  const match = raw.match(/rgba?\(([^)]+)\)/);
  if (match) {
    const [r, g, b] = match[1].split(',').map((part) => parseFloat(part));
    return `${r}, ${g}, ${b}`;
  }

  return '128, 128, 128';
};

/**
 * Fixed dotted grid behind the whole site. Dots near the pointer brighten and
 * grow slightly, fading out with distance. Reads its colour from the theme
 * tokens, so it follows light/dark automatically.
 */
const SiteBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dotColor = '10, 10, 10';
    let baseAlpha = 0.07;
    let peakAlpha = 0.34;

    const pointer = { x: -9999, y: -9999 };
    const target = { x: -9999, y: -9999 };
    let strength = 0;
    let targetStrength = 0;
    let frameId = 0;

    const readTheme = () => {
      const styles = getComputedStyle(document.documentElement);
      dotColor = parseColor(styles.getPropertyValue('--color-text-primary'));
      const dark = document.documentElement.dataset.theme === 'dark';
      baseAlpha = dark ? 0.045 : 0.07;
      peakAlpha = dark ? 0.2 : 0.34;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;

      // Base grid: every dot in one path, one fill.
      ctx.beginPath();
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = offsetX + col * SPACING;
          const y = offsetY + row * SPACING;
          ctx.moveTo(x + DOT_RADIUS, y);
          ctx.arc(x, y, DOT_RADIUS, 0, Math.PI * 2);
        }
      }
      ctx.fillStyle = `rgba(${dotColor}, ${baseAlpha})`;
      ctx.fill();

      if (strength <= 0.001) return;

      // Lit pass: only the dots inside the influence radius.
      const minCol = Math.max(0, Math.floor((pointer.x - INFLUENCE - offsetX) / SPACING));
      const maxCol = Math.min(cols - 1, Math.ceil((pointer.x + INFLUENCE - offsetX) / SPACING));
      const minRow = Math.max(0, Math.floor((pointer.y - INFLUENCE - offsetY) / SPACING));
      const maxRow = Math.min(rows - 1, Math.ceil((pointer.y + INFLUENCE - offsetY) / SPACING));

      for (let row = minRow; row <= maxRow; row++) {
        for (let col = minCol; col <= maxCol; col++) {
          const x = offsetX + col * SPACING;
          const y = offsetY + row * SPACING;
          const distance = Math.hypot(x - pointer.x, y - pointer.y);
          if (distance >= INFLUENCE) continue;

          const t = 1 - distance / INFLUENCE;
          const eased = t * t * (3 - 2 * t) * strength;
          const alpha = baseAlpha + (peakAlpha - baseAlpha) * eased;
          const radius = DOT_RADIUS + 0.85 * eased;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${dotColor}, ${alpha})`;
          ctx.fill();
        }
      }
    };

    const tick = () => {
      frameId = 0;

      const dx = target.x - pointer.x;
      const dy = target.y - pointer.y;
      pointer.x += dx * EASE;
      pointer.y += dy * EASE;
      strength += (targetStrength - strength) * EASE;

      const settled =
        Math.abs(dx) < 0.2 &&
        Math.abs(dy) < 0.2 &&
        Math.abs(targetStrength - strength) < 0.002;

      if (settled) {
        pointer.x = target.x;
        pointer.y = target.y;
        strength = targetStrength;
      }

      draw();

      if (!settled) frameId = requestAnimationFrame(tick);
    };

    const schedule = () => {
      if (!frameId) frameId = requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
      targetStrength = 1;
      schedule();
    };

    const onPointerLeave = () => {
      targetStrength = 0;
      schedule();
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    readTheme();
    resize();

    const themeObserver = new MutationObserver(() => {
      readTheme();
      draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    window.addEventListener('resize', resize);

    if (!reduceMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerLeave);
      window.addEventListener('blur', onPointerLeave);
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-0" />;
};

export default SiteBackground;
