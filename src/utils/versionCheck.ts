declare const __APP_VERSION__: string;

const RELOAD_GUARD_KEY = 'water_show_reloaded_v';
const CHECK_THROTTLE_MS = 15_000;

export function getAppVersion(): string {
  return typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : 'dev';
}

export function forceFreshReload(versionTag?: string): void {
  const url = new URL(window.location.href);
  url.searchParams.set('_v', versionTag || String(Date.now()));
  window.location.replace(url.toString());
}

export function initVersionChecker(onUpdateAvailable: (latestVersion: string) => void): void {
  const current = getAppVersion();
  const launchTime = Date.now();
  let lastCheckAt = 0;
  let notified = false;

  const check = async (): Promise<void> => {
    const now = Date.now();
    if (now - lastCheckAt < CHECK_THROTTLE_MS) return;
    lastCheckAt = now;

    try {
      const res = await fetch(`./version.json?t=${now}`, { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as { version?: string };
      const latest = data.version?.trim();
      if (!latest || latest === current) return;

      if (!notified) {
        notified = true;
        onUpdateAvailable(latest);
      }

      // Auto-reload cleanly on launch/reopen (e.g. iPad Home Screen Web Clip) without looping
      const welcomeOpen = document.getElementById('welcome-dialog')?.hasAttribute('open') ?? false;
      const isInitialLaunch = now - launchTime < 8_000;
      const alreadyAttempted = sessionStorage.getItem(RELOAD_GUARD_KEY) === latest;
      if (!alreadyAttempted && (welcomeOpen || isInitialLaunch)) {
        sessionStorage.setItem(RELOAD_GUARD_KEY, latest);
        forceFreshReload(latest);
      }
    } catch {
      // Ignore transient offline errors
    }
  };

  window.setTimeout(() => void check(), 1500);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void check();
    }
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      void check();
    }
  });
}
