export const FATURAMENTO_OPTIONS = [
  { value: 'ate_50k', label: 'Até R$ 50 mil' },
  { value: '50k_200k', label: 'R$ 50 mil a R$ 200 mil' },
  { value: '200k_500k', label: 'R$ 200 mil a R$ 500 mil' },
  { value: 'acima_500k', label: 'Acima de R$ 500 mil' },
];

export const GARGALO_OPTIONS = [
  { value: 'aquisicao_midia', label: 'Aquisição & Mídia' },
  { value: 'revops_dados', label: 'RevOps & Dados' },
  { value: 'sistemas_shopify_ia', label: 'Sistemas, Shopify & IA' },
  { value: 'arquitetura_completa', label: 'Arquitetura completa' },
];

export const FRENTE_OPTIONS = [
  { value: 'aquisicao_performance', label: 'Aquisição & Performance' },
  { value: 'revops_dados_inteligencia', label: 'RevOps, Dados & Inteligência' },
  { value: 'engenharia_sistemas', label: 'Engenharia & Sistemas' },
  { value: 'arquitetura_completa', label: 'Arquitetura completa' },
];

export const FRENTE_FROM_GARGALO = {
  aquisicao_midia: 'aquisicao_performance',
  revops_dados: 'revops_dados_inteligencia',
  sistemas_shopify_ia: 'engenharia_sistemas',
  arquitetura_completa: 'arquitetura_completa',
};

export const FATURAMENTO_VALUES = new Set(FATURAMENTO_OPTIONS.map((item) => item.value));
export const GARGALO_VALUES = new Set(GARGALO_OPTIONS.map((item) => item.value));
export const FRENTE_VALUES = new Set(FRENTE_OPTIONS.map((item) => item.value));

export const DEAL_PIPELINE = 'default';
export const DEAL_STAGE_NOVO = '1456971156';
export const DEAL_STAGE_CLOSED = new Set(['1456971161', '987234104']);

const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'hotmail.com',
  'hotmail.com.br',
  'outlook.com',
  'outlook.com.br',
  'live.com',
  'msn.com',
  'yahoo.com',
  'yahoo.com.br',
  'icloud.com',
  'me.com',
  'uol.com.br',
  'bol.com.br',
  'terra.com.br',
]);

export function labelOf(options, value) {
  return options.find((item) => item.value === value)?.label || value || '';
}

export function frenteFromGargalo(gargalo) {
  return FRENTE_FROM_GARGALO[gargalo] || '';
}

export function mapLegacyInteresse(interesse) {
  const value = String(interesse || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  if (!value || value === 'carreiras') {
    return { frente: '', gargalo: '' };
  }
  if (value.includes('mais de um') || value.includes('arquitetura')) {
    return { frente: 'arquitetura_completa', gargalo: 'arquitetura_completa' };
  }
  if (
    value.includes('trafego')
    || value.includes('midia')
    || value.includes('redes')
    || value.includes('performance')
    || value.includes('aquisicao')
  ) {
    return { frente: 'aquisicao_performance', gargalo: 'aquisicao_midia' };
  }
  if (value.includes('revops') || value.includes('dados')) {
    return { frente: 'revops_dados_inteligencia', gargalo: 'revops_dados' };
  }
  if (
    value.includes('ia')
    || value.includes('shopify')
    || value.includes('sistema')
    || value.includes('landing')
    || value.includes('implantacao')
  ) {
    return { frente: 'engenharia_sistemas', gargalo: 'sistemas_shopify_ia' };
  }
  return { frente: '', gargalo: '' };
}

export function splitName(nome) {
  const parts = String(nome || '').trim().split(/\s+/).filter(Boolean);
  return {
    firstname: parts[0] || '',
    lastname: parts.slice(1).join(' '),
  };
}

export function emailDomain(email) {
  const domain = String(email || '').split('@')[1] || '';
  return domain.trim().toLowerCase();
}

export function isFreeEmailDomain(domain) {
  if (!domain) return true;
  if (FREE_EMAIL_DOMAINS.has(domain)) return true;
  return /^(gmail|hotmail|outlook|yahoo|icloud|uol|bol|terra)\./.test(domain);
}

export function compactProperties(properties) {
  return Object.fromEntries(
    Object.entries(properties).filter(([, value]) => value !== undefined && value !== null && String(value).trim() !== ''),
  );
}

const PAID_MEDIUM_TOKENS = [
  'cpc',
  'ppc',
  'paid',
  'paid_social',
  'paidsocial',
  'ads',
  'display',
  'remarketing',
  'retargeting',
  'sponsored',
  'cpm',
];

const SEARCH_HOST_TOKENS = [
  'google.',
  'bing.',
  'duckduckgo.',
  'yahoo.',
  'ecosia.',
  'search.brave.com',
  'yandex.',
];

const SOCIAL_HOST_TOKENS = [
  'instagram.',
  'facebook.',
  'fb.',
  'linkedin.',
  'lnkd.in',
  'youtube.',
  'youtu.be',
  'tiktok.',
  't.co',
  'x.com',
  'twitter.',
  'threads.',
];

const SOCIAL_SOURCE_TOKENS = [
  'instagram',
  'facebook',
  'fb',
  'meta',
  'linkedin',
  'youtube',
  'tiktok',
  'twitter',
  'x',
  'threads',
];

export const TIPO_DE_TRAFEGO_LABELS = {
  pago: 'Pago',
  organico: 'Orgânico',
  social_organico: 'Social orgânico',
  referencia: 'Referência',
  email: 'Email',
  direto: 'Direto',
};

function normalizeToken(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function hostnameFrom(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  try {
    const url = raw.includes('://') ? new URL(raw) : new URL(`https://${raw}`);
    return url.hostname.replace(/^www\./, '').toLowerCase();
  } catch (error) {
    return raw.replace(/^www\./, '').toLowerCase();
  }
}

function hostMatches(host, tokens) {
  if (!host) return false;
  return tokens.some((token) => {
    if (token.endsWith('.')) {
      return host.includes(token) || host === token.slice(0, -1) || host.endsWith(`.${token.slice(0, -1)}`);
    }
    return host === token || host.endsWith(`.${token}`);
  });
}

function sourceMatches(source, tokens) {
  const value = normalizeToken(source);
  if (!value) return false;
  return tokens.some((token) => {
    if (token.length <= 2) return value === token;
    return value === token || value.includes(token);
  });
}

function mediumEquals(medium, values) {
  const value = normalizeToken(medium).replace(/[\s-]+/g, '_');
  return values.includes(value);
}

function hasPaidSignal(input) {
  if (input.gclid || input.fbclid || input.ttclid) return true;
  const medium = normalizeToken(input.utm_medium);
  return PAID_MEDIUM_TOKENS.some((token) => medium.includes(token));
}

function isSearchReferrer(referrer) {
  return hostMatches(hostnameFrom(referrer), SEARCH_HOST_TOKENS);
}

function isSocialReferrer(referrer) {
  return hostMatches(hostnameFrom(referrer), SOCIAL_HOST_TOKENS);
}

function isSocialSource(source) {
  const host = hostnameFrom(source);
  if (hostMatches(host, SOCIAL_HOST_TOKENS)) return true;
  return sourceMatches(source, SOCIAL_SOURCE_TOKENS);
}

function isExternalReferrer(referrer) {
  const host = hostnameFrom(referrer);
  if (!host) return false;
  if (host === 'agenciagtx.com.br' || host.endsWith('.agenciagtx.com.br')) return false;
  if (host === 'vercel.app' || host.endsWith('.vercel.app')) return false;
  return true;
}

function readableDomain(referrer) {
  return hostnameFrom(referrer).replace(/[-–—]/g, '');
}

function paidChannel(input) {
  const source = normalizeToken(input.utm_source);
  const referrerHost = hostnameFrom(input.referrer_origem);
  if (input.ttclid || source.includes('tiktok') || hostMatches(referrerHost, ['tiktok.'])) {
    return 'TikTok Ads';
  }
  if (input.gclid || source.includes('google') || source.includes('adwords') || hostMatches(referrerHost, ['google.'])) {
    return 'Google Ads';
  }
  if (
    input.fbclid
    || source.includes('facebook')
    || source.includes('instagram')
    || source.includes('meta')
    || source === 'fb'
    || hostMatches(referrerHost, ['facebook.', 'instagram.', 'fb.'])
  ) {
    return 'Meta Ads';
  }
  if (source.includes('linkedin') || hostMatches(referrerHost, ['linkedin.', 'lnkd.in'])) {
    return 'LinkedIn Ads';
  }
  return 'Mídia Paga';
}

function organicChannel(input) {
  const source = normalizeToken(input.utm_source);
  const referrerHost = hostnameFrom(input.referrer_origem);
  if (source.includes('google') || hostMatches(referrerHost, ['google.'])) {
    return 'Google Orgânico';
  }
  return 'Busca Orgânica';
}

function socialChannel(input) {
  const source = normalizeToken(input.utm_source);
  const referrerHost = hostnameFrom(input.referrer_origem);
  if (source.includes('instagram') || hostMatches(referrerHost, ['instagram.'])) {
    return 'Instagram Orgânico';
  }
  if (source.includes('linkedin') || hostMatches(referrerHost, ['linkedin.', 'lnkd.in'])) {
    return 'LinkedIn Orgânico';
  }
  if (source.includes('youtube') || hostMatches(referrerHost, ['youtube.', 'youtu.be'])) {
    return 'YouTube Orgânico';
  }
  return 'Social Orgânico';
}

export function classifyTraffic(input = {}) {
  const data = {
    utm_source: String(input.utm_source || '').trim(),
    utm_medium: String(input.utm_medium || '').trim(),
    utm_campaign: String(input.utm_campaign || '').trim(),
    gclid: String(input.gclid || '').trim(),
    fbclid: String(input.fbclid || '').trim(),
    ttclid: String(input.ttclid || '').trim(),
    referrer_origem: String(input.referrer_origem || '').trim(),
  };

  let tipo_de_trafego = 'direto';

  if (hasPaidSignal(data)) {
    tipo_de_trafego = 'pago';
  } else if (
    mediumEquals(data.utm_medium, ['email', 'newsletter'])
    || mediumEquals(data.utm_source, ['email', 'newsletter'])
  ) {
    tipo_de_trafego = 'email';
  } else if (
    mediumEquals(data.utm_medium, ['organic', 'seo'])
    || isSearchReferrer(data.referrer_origem)
  ) {
    tipo_de_trafego = 'organico';
  } else if (
    mediumEquals(data.utm_medium, ['social', 'organic_social', 'bio'])
    || isSocialReferrer(data.referrer_origem)
    || isSocialSource(data.utm_source)
  ) {
    tipo_de_trafego = 'social_organico';
  } else if (
    isExternalReferrer(data.referrer_origem)
    || mediumEquals(data.utm_medium, ['referral', 'partner', 'indicacao'])
  ) {
    tipo_de_trafego = 'referencia';
  }

  let canal_de_aquisicao = 'Direto';
  if (tipo_de_trafego === 'pago') canal_de_aquisicao = paidChannel(data);
  if (tipo_de_trafego === 'email') canal_de_aquisicao = 'Email';
  if (tipo_de_trafego === 'organico') canal_de_aquisicao = organicChannel(data);
  if (tipo_de_trafego === 'social_organico') canal_de_aquisicao = socialChannel(data);
  if (tipo_de_trafego === 'referencia') {
    const domain = readableDomain(data.referrer_origem);
    canal_de_aquisicao = domain ? `Referência (${domain})` : 'Referência';
  }

  return {
    tipo_de_trafego,
    canal_de_aquisicao: canal_de_aquisicao.replace(/[-–—]/g, ' ').replace(/\s+/g, ' ').trim(),
  };
}
