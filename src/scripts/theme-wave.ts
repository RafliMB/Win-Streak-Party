type ThemeMode = 'light' | 'dark';

interface ThemeViewTransition {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition: () => void;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void | Promise<void>) => ThemeViewTransition;
};

const STORAGE_KEY = 'wsp-theme';
const CIRCLE_EASING = 'cubic-bezier(0.37, 0, 0.18, 1)';
const FALLBACK_EXPAND_DURATION = 480;
const FALLBACK_FADE_DURATION = 260;

export const initThemeWaveToggle = (themeBtn: HTMLButtonElement): void => {
  const root = document.documentElement;
  const doc = document as DocumentWithViewTransition;

  let activeAnim: Animation | null = null;
  let activeFallbackEl: HTMLElement | null = null;
  let fallbackTimer: number | null = null;
  let transitionSeq = 0;

  const getCurrentTheme = (): ThemeMode => (root.dataset.theme === 'dark' ? 'dark' : 'light');
  let targetTheme: ThemeMode = getCurrentTheme();

  const syncThemeUi = (theme: ThemeMode): void => {
    const isDark = theme === 'dark';
    themeBtn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
    themeBtn.setAttribute('aria-label', isDark ? 'Ubah ke mode terang' : 'Ubah ke mode gelap');
  };

  const persistTheme = (theme: ThemeMode): void => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Abaikan jika penyimpanan browser dibatasi
    }
  };

  const applyTheme = (theme: ThemeMode, shouldPersist: boolean): void => {
    root.dataset.theme = theme;
    syncThemeUi(theme);
    if (shouldPersist) {
      persistTheme(theme);
    }
  };

  const clearFallback = (): void => {
    if (fallbackTimer !== null) {
      window.clearTimeout(fallbackTimer);
      fallbackTimer = null;
    }
    if (activeAnim) {
      try {
        activeAnim.cancel();
      } catch {
        // Abaikan jika animasi sudah tidak aktif
      }
      activeAnim = null;
    }
    if (activeFallbackEl) {
      activeFallbackEl.remove();
      activeFallbackEl = null;
    }
  };

  const finishCleanup = (runId: number): void => {
    if (runId !== transitionSeq) return;
    clearFallback();
    root.style.removeProperty('--scrollbar-track');
    root.classList.remove('is-theme-transitioning');
  };

  const getOrigin = (): { cx: number; cy: number; endRadius: number } => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const rect = themeBtn.getBoundingClientRect();
    const cx = rect.width === 0 && rect.height === 0 ? vw - 48 : rect.left + rect.width / 2;
    const cy = rect.width === 0 && rect.height === 0 ? 38 : rect.top + rect.height / 2;
    const endRadius = Math.hypot(Math.max(cx, vw - cx), Math.max(cy, vh - cy));
    return { cx, cy, endRadius };
  };

  const runFallbackCircle = (next: ThemeMode, runId: number): void => {
    clearFallback();
    const { cx, cy, endRadius } = getOrigin();
    const veil = document.createElement('div');
    veil.className = `theme-circle-fallback theme-circle-fallback--${next}`;
    veil.setAttribute('aria-hidden', 'true');
    const origin = `${cx.toFixed(1)}px ${cy.toFixed(1)}px`;
    veil.style.clipPath = `circle(0px at ${origin})`;
    document.body.appendChild(veil);
    activeFallbackEl = veil;

    const expandAnim = veil.animate(
      [
        { clipPath: `circle(0px at ${origin})` },
        { clipPath: `circle(${Math.ceil(endRadius)}px at ${origin})` },
      ],
      {
        duration: FALLBACK_EXPAND_DURATION,
        easing: CIRCLE_EASING,
        fill: 'forwards',
      }
    );
    activeAnim = expandAnim;

    fallbackTimer = window.setTimeout(() => {
      if (runId !== transitionSeq) return;
      fallbackTimer = null;
      applyTheme(next, true);
    }, Math.round(FALLBACK_EXPAND_DURATION * 0.68));

    expandAnim.onfinish = () => {
      if (runId !== transitionSeq) return;
      applyTheme(next, true);
      const fadeAnim = veil.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: FALLBACK_FADE_DURATION,
        easing: 'ease-out',
        fill: 'forwards',
      });
      activeAnim = fadeAnim;
      fadeAnim.onfinish = () => finishCleanup(runId);
    };
  };

  const toggleTheme = (): void => {
    const next: ThemeMode = targetTheme === 'dark' ? 'light' : 'dark';
    targetTheme = next;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const runId = ++transitionSeq;

    if (reduceMotion) {
      clearFallback();
      root.classList.remove('is-theme-transitioning');
      applyTheme(next, true);
      return;
    }

    if (typeof doc.startViewTransition !== 'function') {
      root.classList.remove('is-theme-transitioning');
      runFallbackCircle(next, runId);
      return;
    }

    // Tetapkan koordinat & radius ke CSS variable SEBELUM startViewTransition
    // agar ::view-transition-new(root) langsung ter-clip di 0px sejak frame pertama (nol flicker)
    const { cx, cy, endRadius } = getOrigin();
    const prevCanvas = getComputedStyle(root).getPropertyValue('--color-canvas').trim();
    if (prevCanvas) {
      root.style.setProperty('--scrollbar-track', prevCanvas);
    }
    root.style.setProperty('--vt-x', `${cx.toFixed(1)}px`);
    root.style.setProperty('--vt-y', `${cy.toFixed(1)}px`);
    root.style.setProperty('--vt-r', `${Math.ceil(endRadius)}px`);

    // Panggil startViewTransition langsung tanpa skipTransition() manual sebelumnya:
    // browser menimpa transisi lama secara atomik tanpa merender 1 frame kosong/flicker
    const transition = doc.startViewTransition(() => {
      root.classList.add('is-theme-transitioning');
      applyTheme(next, true);
    });

    transition.finished
      .catch(() => {
        // Abaikan pembatalan akibat klik berulang
      })
      .finally(() => {
        finishCleanup(runId);
      });
  };

  syncThemeUi(targetTheme);

  themeBtn.addEventListener('click', toggleTheme);

  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  mediaQuery.addEventListener('change', (event) => {
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      return;
    }
    const next: ThemeMode = event.matches ? 'dark' : 'light';
    targetTheme = next;
    applyTheme(next, false);
  });
};
