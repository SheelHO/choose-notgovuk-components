// Shared helpers: find Chrome, launch Playwright, tiny result collector.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';

export const require = createRequire(import.meta.url);

/** Resolve a package from scripts/node_modules, or failing that from the folder you ran the command in. */
export function resolveAny(id) {
  for (const base of [import.meta.url, `file://${process.cwd()}/`]) {
    try {
      return createRequire(base).resolve(id);
    } catch {
      /* try the next place */
    }
  }
  throw new Error(`${id} not found`);
}

/** playwright-core from scripts/node_modules, or failing that from the folder you ran the command in. */
function loadPlaywright() {
  for (const base of [import.meta.url, `file://${process.cwd()}/`]) {
    try {
      return createRequire(base)('playwright-core');
    } catch {
      /* try the next place */
    }
  }
  throw new Error('playwright-core not found. Run npm install in scripts/ (or in the folder you ran this from).');
}

export function findChrome(explicit) {
  const candidates = [
    explicit, process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);
  return candidates.find((p) => existsSync(p));
}

export async function launch(explicit) {
  const executablePath = findChrome(explicit);
  if (!executablePath) throw new Error('No Chrome/Chromium found. Set CHROME_PATH or pass --chrome PATH.');
  const { chromium } = loadPlaywright();
  return chromium.launch({ executablePath });
}

/** Collects named checks. ok=false fails the run; advice is reported but does not fail. */
export function collector() {
  const results = [];
  return {
    results,
    check(scope, name, ok, detail = '', { advice = false } = {}) {
      results.push({ scope, name, ok: !!ok, detail: ok ? '' : detail, advice });
    },
    get failures() {
      return results.filter((r) => !r.ok && !r.advice);
    },
    get advice() {
      return results.filter((r) => !r.ok && r.advice);
    },
  };
}
