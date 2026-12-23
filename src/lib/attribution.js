/**
 * Atribuição de primeira entrada da sessão.
 * Captura UTMs, click IDs, referrer externo e landing na primeira página
 * e só atualiza a campanha quando chega uma query explícita nova.
 */

export const ATTRIBUTION_STORAGE_KEY = 'gtx_attribution';
export const ATTRIBUTION_SESSION_KEY = '_gtx_session_id';

export const CAMPAIGN_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'fbclid',
  'ttclid',
];

const EXPLICIT_CAMPAIGN_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'gclid',
  'fbclid',
  'ttclid',
];

const OWN_HOST_SUFFIXES = [
  'agenciagtx.com.br',
  'vercel.app',
];

function cleanValue(value, max = 500) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

export function hostnameOf(value) {
  const raw = cleanValue(value, 2000);
  if (!raw) return '';
  try {
    const url = raw.includes('://') ? new URL(raw) : new URL(`https://${raw}`);
    return url.hostname.replace(/^www\./, '').toLowerCase();
  } catch (error) {
    return raw.replace(/^www\./, '').toLowerCase();
  }
}

export function isOwnHost(hostname, currentHost = '') {
  const host = hostnameOf(hostname);
  if (!host) return false;
  const current = hostnameOf(currentHost);
  if (current && (host === current || host.endsWith(`.${current}`))) return true;
  if (host === 'localhost' || host === '127.0.0.1') return true;
  return OWN_HOST_SUFFIXES.some((suffix) => host === suffix || host.endsWith(`.${suffix}`));
}

export function externalReferrer(referrer, currentHost = '') {
  const value = cleanValue(referrer, 2000);
  if (!value) return '';
  const host = hostnameOf(value);
  if (!host || isOwnHost(host, currentHost)) return '';
  return value;
}

export function campaignFromSearch(search) {
  const params = new URLSearchParams(search || '');
  const campaign = {};
  CAMPAIGN_KEYS.forEach((key) => {
    campaign[key] = cleanValue(params.get(key) || '', 500);
  });
  return campaign;
}

export function hasExplicitCampaign(campaign) {
  return EXPLICIT_CAMPAIGN_KEYS.some((key) => cleanValue(campaign?.[key]));
}

export function landingFromLocation(locationLike) {
  if (!locationLike) return '';
  const path = cleanValue(locationLike.pathname || '/', 300) || '/';
  const search = cleanValue(locationLike.search || '', 500);
  return `${path}${search}`.slice(0, 500);
}

function emptyAttribution() {
  const empty = {
    referrer_origem: '',
    landing: '',
    pagina_de_origem: '',
  };
  CAMPAIGN_KEYS.forEach((key) => {
    empty[key] = '';
  });
  return empty;
}

export function normalizeAttribution(input) {
  const source = input && typeof input === 'object' ? input : {};
  const next = emptyAttribution();
  CAMPAIGN_KEYS.forEach((key) => {
    next[key] = cleanValue(source[key], 500);
  });
  next.referrer_origem = cleanValue(source.referrer_origem, 2000);
  next.landing = cleanValue(source.landing || source.pagina_de_origem, 500);
  next.pagina_de_origem = cleanValue(source.pagina_de_origem || source.landing, 500);
  return next;
}

export function mergeAttribution(storedInput, incomingInput) {
  const stored = normalizeAttribution(storedInput);
  const incoming = normalizeAttribution(incomingInput);
  const firstVisit = !stored.landing;

  if (firstVisit) {
    return normalizeAttribution({
      ...incoming,
      landing: incoming.landing,
      pagina_de_origem: incoming.landing || incoming.pagina_de_origem,
      referrer_origem: incoming.referrer_origem,
    });
  }

  if (hasExplicitCampaign(incoming)) {
    const next = {
      ...stored,
      landing: stored.landing,
      pagina_de_origem: stored.pagina_de_origem || stored.landing,
      referrer_origem: incoming.referrer_origem || stored.referrer_origem,
    };
    CAMPAIGN_KEYS.forEach((key) => {
      next[key] = incoming[key];
    });
    return normalizeAttribution(next);
  }

  return normalizeAttribution({
    ...stored,
    landing: stored.landing,
    pagina_de_origem: stored.pagina_de_origem || stored.landing,
    referrer_origem: stored.referrer_origem || incoming.referrer_origem,
  });
}

function readJson(storage, key) {
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
}

function writeJson(storage, key, value) {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Storage may be unavailable in private mode.
  }
}

function sessionIdFrom(storage) {
  if (!storage) return '';
  try {
    return storage.getItem(ATTRIBUTION_SESSION_KEY) || '';
  } catch (error) {
    return '';
  }
}

function ensureSessionId(storage) {
  if (!storage) return '';
  const existing = sessionIdFrom(storage);
  if (existing) return existing;
  const created = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
  try {
    storage.setItem(ATTRIBUTION_SESSION_KEY, created);
  } catch (error) {
    return '';
  }
  return created;
}

export function readStoredAttribution(env = {}) {
  const sessionStorageRef = env.sessionStorage;
  const localStorageRef = env.localStorage;
  const sessionId = sessionIdFrom(sessionStorageRef);
  const fromSession = readJson(sessionStorageRef, ATTRIBUTION_STORAGE_KEY);
  if (fromSession) return normalizeAttribution(fromSession);

  const fromLocal = readJson(localStorageRef, ATTRIBUTION_STORAGE_KEY);
  if (fromLocal && sessionId && fromLocal.session_id === sessionId) {
    return normalizeAttribution(fromLocal);
  }
  return normalizeAttribution({});
}

export function persistAttribution(attribution, env = {}) {
  const sessionStorageRef = env.sessionStorage;
  const localStorageRef = env.localStorage;
  const sessionId = ensureSessionId(sessionStorageRef);
  const payload = {
    ...normalizeAttribution(attribution),
    session_id: sessionId,
  };
  writeJson(sessionStorageRef, ATTRIBUTION_STORAGE_KEY, payload);
  writeJson(localStorageRef, ATTRIBUTION_STORAGE_KEY, payload);
  return normalizeAttribution(payload);
}

export function captureAttributionFromEnv(env = {}) {
  ensureSessionId(env.sessionStorage);
  const locationLike = env.location || {};
  const currentHost = locationLike.hostname || locationLike.host || '';
  const incoming = {
    ...campaignFromSearch(locationLike.search || ''),
    referrer_origem: externalReferrer(env.referrer || '', currentHost),
    landing: landingFromLocation(locationLike),
    pagina_de_origem: landingFromLocation(locationLike),
  };
  const stored = readStoredAttribution(env);
  const merged = mergeAttribution(stored, incoming);
  return persistAttribution(merged, env);
}

export function captureAttribution() {
  if (typeof window === 'undefined') return normalizeAttribution({});
  return captureAttributionFromEnv({
    location: window.location,
    referrer: typeof document !== 'undefined' ? document.referrer : '',
    sessionStorage: window.sessionStorage,
    localStorage: window.localStorage,
  });
}

export function readAttribution() {
  return captureAttribution();
}
