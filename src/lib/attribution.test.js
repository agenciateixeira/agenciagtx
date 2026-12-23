import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  campaignFromSearch,
  captureAttributionFromEnv,
  externalReferrer,
  hasExplicitCampaign,
  mergeAttribution,
} from './attribution.js';

function memoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem(key, value) {
      data[key] = String(value);
    },
  };
}

describe('externalReferrer', () => {
  it('keeps an external search referrer', () => {
    assert.equal(
      externalReferrer('https://www.google.com/search?q=gtx', 'agenciagtx.com.br'),
      'https://www.google.com/search?q=gtx',
    );
  });

  it('ignores the agency domain and vercel previews', () => {
    assert.equal(externalReferrer('https://www.agenciagtx.com.br/contato', 'agenciagtx.com.br'), '');
    assert.equal(externalReferrer('https://agenciagtx.vercel.app/', 'localhost'), '');
  });
});

describe('mergeAttribution', () => {
  it('stores the first landing and does not replace it with empty values', () => {
    const first = mergeAttribution({}, {
      utm_source: 'google',
      utm_medium: 'cpc',
      gclid: 'abc',
      landing: '/?utm_source=google&utm_medium=cpc&gclid=abc',
      referrer_origem: 'https://www.google.com/',
    });
    const afterNav = mergeAttribution(first, {
      landing: '/contato',
      referrer_origem: '',
    });

    assert.equal(afterNav.utm_source, 'google');
    assert.equal(afterNav.utm_medium, 'cpc');
    assert.equal(afterNav.gclid, 'abc');
    assert.equal(afterNav.landing, '/?utm_source=google&utm_medium=cpc&gclid=abc');
    assert.equal(afterNav.pagina_de_origem, '/?utm_source=google&utm_medium=cpc&gclid=abc');
    assert.equal(afterNav.referrer_origem, 'https://www.google.com/');
  });

  it('updates campaign fields only when a new explicit query arrives', () => {
    const first = mergeAttribution({}, {
      utm_source: 'google',
      utm_medium: 'cpc',
      gclid: 'abc',
      landing: '/',
    });
    const updated = mergeAttribution(first, {
      utm_source: 'facebook',
      utm_medium: 'paid_social',
      fbclid: 'meta123',
      landing: '/contato',
      referrer_origem: 'https://l.facebook.com/',
    });

    assert.equal(updated.utm_source, 'facebook');
    assert.equal(updated.fbclid, 'meta123');
    assert.equal(updated.gclid, '');
    assert.equal(updated.landing, '/');
    assert.equal(updated.referrer_origem, 'https://l.facebook.com/');
  });
});

describe('captureAttributionFromEnv', () => {
  it('persists first touch across a later page without query params', () => {
    const sessionStorage = memoryStorage({ _gtx_session_id: 'sess_1' });
    const localStorage = memoryStorage();

    const first = captureAttributionFromEnv({
      location: {
        hostname: 'agenciagtx.com.br',
        pathname: '/',
        search: '?utm_source=google&utm_medium=cpc&gclid=click1',
      },
      referrer: 'https://www.google.com/',
      sessionStorage,
      localStorage,
    });

    const later = captureAttributionFromEnv({
      location: {
        hostname: 'agenciagtx.com.br',
        pathname: '/contato',
        search: '',
      },
      referrer: 'https://agenciagtx.com.br/',
      sessionStorage,
      localStorage,
    });

    assert.equal(first.gclid, 'click1');
    assert.equal(later.utm_source, 'google');
    assert.equal(later.utm_medium, 'cpc');
    assert.equal(later.gclid, 'click1');
    assert.equal(later.landing, '/?utm_source=google&utm_medium=cpc&gclid=click1');
    assert.equal(later.referrer_origem, 'https://www.google.com/');
    assert.equal(hasExplicitCampaign(campaignFromSearch('')), false);
  });
});
