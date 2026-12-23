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
