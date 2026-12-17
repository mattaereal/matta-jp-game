export type CelebrationVariant = 'gold' | 'sakura' | 'graduation';

interface VariantConfig {
  count: number;
  colors: readonly string[];
  spreadRadius: number;
  upwardLift: number;
  petalRatio: number;
}

const VARIANT_CONFIG: Record<CelebrationVariant, VariantConfig> = {
  gold: {
    count: 14,
    colors: ['#d49b2a', '#f2ca63', '#a97015', '#c6482f', '#fdf5dc'],
    spreadRadius: 96,
    upwardLift: 68,
    petalRatio: 0.35,
  },
  sakura: {
    count: 18,
    colors: ['#f4bec7', '#d27c87', '#fae1e5', '#e4b34c', '#7da889'],
    spreadRadius: 112,
    upwardLift: 78,
    petalRatio: 0.72,
  },
  graduation: {
    count: 28,
    colors: ['#d49b2a', '#f2ca63', '#d27c87', '#f4bec7', '#c6482f', '#447353', '#2c4a63'],
    spreadRadius: 150,
    upwardLift: 105,
    petalRatio: 0.5,
  },
};

const CLEANUP_FALLBACK_MS = 1250;

function prefersReducedMotion(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return true;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function resolveOrigin(originEl?: HTMLElement | null): { x: number; y: number } {
  const vw = window.innerWidth || 1024;
  const vh = window.innerHeight || 768;

  if (originEl && originEl.isConnected) {
    const rect = originEl.getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      return {
        x: Math.min(Math.max(cx, 24), vw - 24),
        y: Math.min(Math.max(cy, 24), vh - 24),
      };
    }
  }

  return {
    x: Math.round(vw / 2),
    y: Math.round(vh * 0.28),
  };
}

/**
 * Triggers a lightweight, GPU-accelerated (`transform` + `opacity` only)
 * burst of warm watercolor sakura petals and gold-foil confetti particles.
 * Respects `prefers-reduced-motion` and auto-cleans once all animations finish
 * (with a 1250ms safety fallback) for zero leaks.
 */
export function triggerCelebrationBurst(
  variant: CelebrationVariant,
  originEl?: HTMLElement | null
): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (prefersReducedMotion()) return;
  if (!document.body) return;

  const config = VARIANT_CONFIG[variant];
  const origin = resolveOrigin(originEl);

  const layer = document.createElement('div');
  layer.setAttribute('aria-hidden', 'true');
  layer.style.position = 'fixed';
  layer.style.inset = '0';
  layer.style.pointerEvents = 'none';
  layer.style.overflow = 'hidden';
  layer.style.zIndex = '9999';
  layer.style.contain = 'layout style';

  const fragment = document.createDocumentFragment();
  const pendingAnimations: Array<{
    particle: HTMLSpanElement;
    keyframes: Keyframe[];
    options: KeyframeAnimationOptions;
  }> = [];

  for (let i = 0; i < config.count; i += 1) {
    const particle = document.createElement('span');
    const isPetal = Math.random() < config.petalRatio;
    const color = config.colors[i % config.colors.length];

    const width = isPetal ? 7 + Math.random() * 5 : 5 + Math.random() * 4.5;
    const height = isPetal ? width * 0.62 : width * (0.7 + Math.random() * 0.5);

    particle.style.position = 'fixed';
    particle.style.left = `${origin.x}px`;
    particle.style.top = `${origin.y}px`;
    particle.style.width = `${width.toFixed(1)}px`;
    particle.style.height = `${height.toFixed(1)}px`;
    particle.style.backgroundColor = color;
    particle.style.borderRadius = isPetal
      ? '75% 18% 75% 18%'
      : i % 4 === 0
        ? '999px'
        : '2px';
    particle.style.willChange = 'transform, opacity';
    particle.style.opacity = '0';

    // Fan particles radially with a crisp upward pop and gentle gravity drop
    const baseAngle =
      (i / config.count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
    const distance =
      config.spreadRadius * (0.48 + Math.random() * 0.68);
    const dxPeak = Math.cos(baseAngle) * distance * 0.72;
    const dyPeak =
      Math.sin(baseAngle) * distance * 0.55 -
      config.upwardLift * (0.5 + Math.random() * 0.55);

    const dxEnd = dxPeak * 1.32 + (Math.random() - 0.5) * 26;
    const dyEnd = dyPeak + 44 + Math.random() * 48;

    const rotStart = Math.round((Math.random() - 0.5) * 80);
    const rotPeak = rotStart + Math.round((Math.random() - 0.5) * 220);
    const rotEnd = rotPeak + Math.round((Math.random() - 0.5) * 260);

    const duration = Math.round(620 + Math.random() * 190);
    const delay = Math.round(Math.random() * 35);

    fragment.appendChild(particle);

    pendingAnimations.push({
      particle,
      keyframes: [
        {
          transform: `translate3d(-50%, -50%, 0) rotate(${rotStart}deg) scale(0.45)`,
          opacity: 0.95,
          offset: 0,
          easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
        },
        {
          transform: `translate3d(calc(-50% + ${dxPeak.toFixed(1)}px), calc(-50% + ${dyPeak.toFixed(1)}px), 0) rotate(${rotPeak}deg) scale(1.05)`,
          opacity: 1,
          offset: 0.42,
          easing: 'cubic-bezier(0.32, 0, 0.67, 0)',
        },
        {
          transform: `translate3d(calc(-50% + ${dxEnd.toFixed(1)}px), calc(-50% + ${dyEnd.toFixed(1)}px), 0) rotate(${rotEnd}deg) scale(0.68)`,
          opacity: 0,
          offset: 1,
        },
      ],
      options: {
        duration,
        delay,
        fill: 'forwards',
      },
    });
  }

  layer.appendChild(fragment);
  document.body.appendChild(layer);

  const anims: Animation[] = [];
  for (const { particle, keyframes, options } of pendingAnimations) {
    if (typeof particle.animate === 'function') {
      anims.push(particle.animate(keyframes, options));
    }
  }

  let cleaned = false;
  let fallbackTimer: number | null = null;
  const cleanup = () => {
    if (cleaned) return;
    cleaned = true;
    if (fallbackTimer !== null) {
      window.clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    layer.remove();
  };

  fallbackTimer = window.setTimeout(cleanup, CLEANUP_FALLBACK_MS);

  if (anims.length > 0) {
    void Promise.all(anims.map((a) => a.finished.catch(() => {}))).then(
      cleanup
    );
  } else {
    cleanup();
  }
}
