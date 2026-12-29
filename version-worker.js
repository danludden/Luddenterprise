/*
 * Luddenterprise site version worker
 *
 * Load from any page on this domain:
 *   const versionWorker = new Worker('/version-worker.js');
 *   versionWorker.onmessage = ({ data }) => {
 *     if (data.type === 'version') console.log('Current site version:', data.version);
 *     if (data.type === 'update') console.log('A newer site version is available:', data.version);
 *   };
 *
 * Optional commands:
 *   versionWorker.postMessage({ type: 'check' });          // check immediately
 *   versionWorker.postMessage({ type: 'set-interval', ms: 30000 });
 *   versionWorker.postMessage({ type: 'stop' });
 *   versionWorker.postMessage({ type: 'start' });
 *
 * The worker reports updates but never reloads the page automatically.
 */

const VERSION_URL = new URL('/version.json', self.location.origin).href;
const DEFAULT_INTERVAL_MS = 60_000;
const MIN_INTERVAL_MS = 10_000;

let intervalMs = DEFAULT_INTERVAL_MS;
let timer = null;
let lastVersion = null;
let checking = false;

async function checkVersion() {
  if (checking) return;
  checking = true;

  try {
    const response = await fetch(VERSION_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Version check failed (${response.status})`);

    const data = await response.json();
    if (!data || typeof data.version !== 'string' || !data.version.trim()) {
      throw new Error('The version endpoint returned an invalid response');
    }

    const version = data.version.trim();

    if (lastVersion === null) {
      lastVersion = version;
      self.postMessage({ type: 'version', version, builtAt: data.builtAt || null });
    } else if (version !== lastVersion) {
      const previousVersion = lastVersion;
      lastVersion = version;
      self.postMessage({
        type: 'update',
        version,
        previousVersion,
        builtAt: data.builtAt || null
      });
    }
  } catch (error) {
    self.postMessage({ type: 'error', message: error.message || 'Unable to check site version' });
  } finally {
    checking = false;
  }
}

function start() {
  if (timer !== null) return;
  checkVersion();
  timer = setInterval(checkVersion, intervalMs);
}

function stop() {
  if (timer !== null) clearInterval(timer);
  timer = null;
}

self.onmessage = ({ data }) => {
  if (!data || typeof data !== 'object') return;

  switch (data.type) {
    case 'check':
      checkVersion();
      break;
    case 'stop':
      stop();
      break;
    case 'start':
      start();
      break;
    case 'set-interval':
      if (Number.isFinite(data.ms)) {
        intervalMs = Math.max(MIN_INTERVAL_MS, Math.floor(data.ms));
        if (timer !== null) {
          stop();
          start();
        }
      }
      break;
  }
};

start();
