import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { classifyTraffic } from './leadHubspot.js';

describe('classifyTraffic', () => {
  it('classifies Google Ads as pago', () => {
    const result = classifyTraffic({
      utm_source: 'google',
      utm_medium: 'cpc',
      gclid: 'Cj0KCQjw',
    });
    assert.equal(result.tipo_de_trafego, 'pago');
    assert.equal(result.canal_de_aquisicao, 'Google Ads');
  });

  it('classifies Meta Ads as pago', () => {
    const result = classifyTraffic({
      utm_source: 'facebook',
      utm_medium: 'paid_social',
      fbclid: 'IwAR123',
    });
    assert.equal(result.tipo_de_trafego, 'pago');
    assert.equal(result.canal_de_aquisicao, 'Meta Ads');
  });

  it('classifies a Google referrer as organico', () => {
    const result = classifyTraffic({
      referrer_origem: 'https://www.google.com/search?q=agencia+gtx',
    });
    assert.equal(result.tipo_de_trafego, 'organico');
    assert.equal(result.canal_de_aquisicao, 'Google Orgânico');
  });

  it('classifies Instagram as social_organico', () => {
    const result = classifyTraffic({
      referrer_origem: 'https://l.instagram.com/',
    });
    assert.equal(result.tipo_de_trafego, 'social_organico');
    assert.equal(result.canal_de_aquisicao, 'Instagram Orgânico');
  });

  it('classifies LinkedIn as social_organico', () => {
    const result = classifyTraffic({
      utm_source: 'linkedin',
      utm_medium: 'social',
    });
    assert.equal(result.tipo_de_trafego, 'social_organico');
    assert.equal(result.canal_de_aquisicao, 'LinkedIn Orgânico');
  });

  it('classifies an external site as referencia', () => {
    const result = classifyTraffic({
      referrer_origem: 'https://parceiro.com.br/indicacao',
    });
    assert.equal(result.tipo_de_trafego, 'referencia');
    assert.equal(result.canal_de_aquisicao, 'Referência (parceiro.com.br)');
  });

  it('classifies newsletter traffic as email', () => {
    const result = classifyTraffic({
      utm_source: 'newsletter',
      utm_medium: 'email',
    });
    assert.equal(result.tipo_de_trafego, 'email');
    assert.equal(result.canal_de_aquisicao, 'Email');
  });

  it('classifies a visit without signals as direto', () => {
    const result = classifyTraffic({});
    assert.equal(result.tipo_de_trafego, 'direto');
    assert.equal(result.canal_de_aquisicao, 'Direto');
  });

  it('keeps paid ahead of a social referrer when fbclid is present', () => {
    const result = classifyTraffic({
      fbclid: 'abc',
      referrer_origem: 'https://instagram.com/',
    });
    assert.equal(result.tipo_de_trafego, 'pago');
    assert.equal(result.canal_de_aquisicao, 'Meta Ads');
  });

  it('does not emit hyphens in canal_de_aquisicao', () => {
    const result = classifyTraffic({
      referrer_origem: 'https://foo-bar.example.com/path',
    });
    assert.equal(result.tipo_de_trafego, 'referencia');
    assert.equal(result.canal_de_aquisicao.includes('-'), false);
    assert.equal(result.canal_de_aquisicao.includes('–'), false);
    assert.equal(result.canal_de_aquisicao.includes('—'), false);
  });
});
