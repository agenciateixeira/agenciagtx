import {
  DEAL_PIPELINE,
  DEAL_STAGE_CLOSED,
  DEAL_STAGE_NOVO,
  FATURAMENTO_OPTIONS,
  FATURAMENTO_VALUES,
  FRENTE_OPTIONS,
  FRENTE_VALUES,
  GARGALO_OPTIONS,
  GARGALO_VALUES,
  compactProperties,
  emailDomain,
  frenteFromGargalo,
  isFreeEmailDomain,
  labelOf,
  mapLegacyInteresse,
  splitName,
  classifyTraffic,
  TIPO_DE_TRAFEGO_LABELS,
} from '../../lib/leadHubspot';

const HUBSPOT = 'https://api.hubapi.com';

function clean(value, max = 2000) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function hubspotFailure(action, result) {
  const message = result?.json?.message || result?.json?.raw || `Falha ao ${action}`;
  console.error('[leads] HubSpot', action, result?.status || '', message, result?.json?.errors || '');
  const error = new Error(message);
  error.status = result?.status || 502;
  error.action = action;
  return error;
}

async function hubspot(path, token, options = {}) {
  const response = await fetch(`${HUBSPOT}${path}`, {
    method: options.method || 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const text = await response.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch (error) {
    json = { raw: text };
  }
  return { ok: response.ok, status: response.status, json };
}

async function saveContact(token, properties) {
  const upsert = await hubspot('/crm/v3/objects/contacts/batch/upsert', token, {
    method: 'POST',
    body: {
      inputs: [
        {
          id: properties.email,
          idProperty: 'email',
          properties,
        },
      ],
    },
  });

  if (upsert.ok && upsert.json?.results?.[0]?.id) {
    return upsert.json.results[0].id;
  }

  console.error('[leads] HubSpot upsert de contato falhou, tentando busca por email', upsert.status, upsert.json?.message || '');

  const search = await hubspot('/crm/v3/objects/contacts/search', token, {
    method: 'POST',
    body: {
      filterGroups: [
        { filters: [{ propertyName: 'email', operator: 'EQ', value: properties.email }] },
      ],
      limit: 1,
    },
  });

  if (!search.ok) {
    throw hubspotFailure('buscar contato', search);
  }

  const existing = search.json?.results?.[0]?.id;
  if (existing) {
    const patched = await hubspot(`/crm/v3/objects/contacts/${existing}`, token, {
      method: 'PATCH',
      body: { properties },
    });
    if (patched.ok) return existing;
    throw hubspotFailure('atualizar contato', patched);
  }

  const created = await hubspot('/crm/v3/objects/contacts', token, {
    method: 'POST',
    body: { properties },
  });
  if (created.ok && created.json?.id) return created.json.id;

  throw hubspotFailure('criar contato', created.ok ? upsert : created);
}

async function findOpenDeal(token, contactId) {
  const assoc = await hubspot(`/crm/v4/objects/contacts/${contactId}/associations/deals?limit=100`, token);
  if (!assoc.ok) {
    throw hubspotFailure('listar negócios do contato', assoc);
  }

  const ids = (assoc.json?.results || [])
    .map((item) => item.toObjectId || item.id)
    .filter(Boolean)
    .map((id) => String(id));

  if (!ids.length) return null;

  const batch = await hubspot('/crm/v3/objects/deals/batch/read', token, {
    method: 'POST',
    body: {
      properties: ['dealname', 'pipeline', 'dealstage', 'hs_lastmodifieddate'],
      inputs: ids.map((id) => ({ id })),
    },
  });

  if (!batch.ok) {
    throw hubspotFailure('ler negócios do contato', batch);
  }

  const openDeals = (batch.json?.results || [])
    .filter((deal) => deal.properties?.pipeline === DEAL_PIPELINE)
    .filter((deal) => !DEAL_STAGE_CLOSED.has(String(deal.properties?.dealstage || '')))
    .sort((a, b) => String(b.properties?.hs_lastmodifieddate || '').localeCompare(String(a.properties?.hs_lastmodifieddate || '')));

  return openDeals[0] || null;
}

async function saveDeal(token, contactId, lead) {
  const properties = compactProperties({
    frente_de_interesse: lead.frente_de_interesse,
    faturamento_mensal_faixa: lead.faturamento_mensal_faixa,
    principal_gargalo: lead.principal_gargalo,
    tipo_de_trafego: lead.tipo_de_trafego,
    canal_de_aquisicao: lead.canal_de_aquisicao,
    utm_source: lead.utm_source,
    utm_medium: lead.utm_medium,
    utm_campaign: lead.utm_campaign,
    utm_content: lead.utm_content,
    utm_term: lead.utm_term,
    gclid: lead.gclid,
    fbclid: lead.fbclid,
    pagina_de_origem: lead.pagina_de_origem,
    referrer_origem: lead.referrer_origem,
  });

  const existing = await findOpenDeal(token, contactId);
  if (existing?.id) {
    if (Object.keys(properties).length) {
      const patched = await hubspot(`/crm/v3/objects/deals/${existing.id}`, token, {
        method: 'PATCH',
        body: { properties },
      });
      if (!patched.ok) {
        throw hubspotFailure('atualizar negócio aberto', patched);
      }
    }
    return { id: existing.id, created: false };
  }

  const created = await hubspot('/crm/v3/objects/deals', token, {
    method: 'POST',
    body: {
      properties: {
        dealname: lead.dealName,
        pipeline: DEAL_PIPELINE,
        dealstage: DEAL_STAGE_NOVO,
        ...properties,
      },
      associations: [
        {
          to: { id: contactId },
          types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 3 }],
        },
      ],
    },
  });

  if (!created.ok || !created.json?.id) {
    throw hubspotFailure('criar negócio', created);
  }

  return { id: created.json.id, created: true };
}

async function saveNote(token, lead, contactId, dealId) {
  const associations = [
    {
      to: { id: contactId },
      types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 202 }],
    },
  ];
  if (dealId) {
    associations.push({
      to: { id: dealId },
      types: [{ associationCategory: 'HUBSPOT_DEFINED', associationTypeId: 214 }],
    });
  }

  const note = await hubspot('/crm/v3/objects/notes', token, {
    method: 'POST',
    body: {
      properties: {
        hs_timestamp: Date.now(),
        hs_note_body: noteBody(lead),
      },
      associations,
    },
  });

  if (!note.ok) {
    throw hubspotFailure('gravar nota', note);
  }

  return note.json?.id || true;
}

async function associateDefault(token, fromType, fromId, toType, toId) {
  const result = await hubspot(
    `/crm/v4/objects/${fromType}/${fromId}/associations/default/${toType}/${toId}`,
    token,
    { method: 'PUT' },
  );
  if (!result.ok) {
    throw hubspotFailure(`associar ${fromType} a ${toType}`, result);
  }
}

async function saveCompany(token, lead, contactId, dealId) {
  const domain = emailDomain(lead.email);
  if (isFreeEmailDomain(domain)) return null;

  try {
    const search = await hubspot('/crm/v3/objects/companies/search', token, {
      method: 'POST',
      body: {
        filterGroups: [
          { filters: [{ propertyName: 'domain', operator: 'EQ', value: domain }] },
        ],
        properties: ['name', 'domain'],
        limit: 1,
      },
    });

    if (!search.ok) {
      throw hubspotFailure('buscar empresa', search);
    }

    let companyId = search.json?.results?.[0]?.id;
    if (!companyId) {
      const created = await hubspot('/crm/v3/objects/companies', token, {
        method: 'POST',
        body: {
          properties: compactProperties({
            name: lead.empresa || domain,
            domain,
          }),
        },
      });
      if (!created.ok || !created.json?.id) {
        throw hubspotFailure('criar empresa', created);
      }
      companyId = created.json.id;
    }

    await associateDefault(token, 'contacts', contactId, 'companies', companyId);
    if (dealId) {
      await associateDefault(token, 'deals', dealId, 'companies', companyId);
    }
    return companyId;
  } catch (error) {
    console.error('[leads] HubSpot empresa', error.status || '', error.message);
    return null;
  }
}

function noteBody(lead) {
  const lines = [
    `Página: ${lead.pagina || ''}`,
    `Página de origem: ${lead.pagina_de_origem || ''}`,
    `Frente de interesse: ${labelOf(FRENTE_OPTIONS, lead.frente_de_interesse)}`,
    `Faturamento mensal: ${labelOf(FATURAMENTO_OPTIONS, lead.faturamento_mensal_faixa)}`,
    `Principal gargalo: ${labelOf(GARGALO_OPTIONS, lead.principal_gargalo)}`,
    `Interesse: ${lead.interesse || ''}`,
    `Empresa: ${lead.empresa || ''}`,
    `Telefone: ${lead.telefone || ''}`,
    `Mensagem: ${lead.mensagem || ''}`,
    'Origem: site',
    `Tipo de tráfego: ${TIPO_DE_TRAFEGO_LABELS[lead.tipo_de_trafego] || lead.tipo_de_trafego || ''}`,
    `Canal de aquisição: ${lead.canal_de_aquisicao || ''}`,
    `Landing: ${lead.landing || ''}`,
    `utm_source: ${lead.utm_source || ''}`,
    `utm_medium: ${lead.utm_medium || ''}`,
    `utm_campaign: ${lead.utm_campaign || ''}`,
    `utm_content: ${lead.utm_content || ''}`,
    `utm_term: ${lead.utm_term || ''}`,
    `gclid: ${lead.gclid || ''}`,
    `fbclid: ${lead.fbclid || ''}`,
    `Referrer de origem: ${lead.referrer_origem || ''}`,
  ];
  return lines.map((line) => escapeHtml(line)).join('<br>');
}

function resolveClassification(body) {
  const gargalo = clean(body.principal_gargalo, 80);
  const faturamento = clean(body.faturamento_mensal_faixa, 80);
  const frenteInformada = clean(body.frente_de_interesse, 80);
  const interesse = clean(body.interesse, 120);
  const legado = mapLegacyInteresse(interesse);

  const principal_gargalo = GARGALO_VALUES.has(gargalo) ? gargalo : legado.gargalo;
  const frente_de_interesse = FRENTE_VALUES.has(frenteInformada)
    ? frenteInformada
    : (frenteFromGargalo(principal_gargalo) || legado.frente);
  const faturamento_mensal_faixa = FATURAMENTO_VALUES.has(faturamento) ? faturamento : '';

  return {
    interesse,
    principal_gargalo,
    frente_de_interesse,
    faturamento_mensal_faixa,
    diagnostico: Boolean(gargalo || faturamento || frenteInformada),
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, message: 'Método não permitido.' });
  }

  const body = req.body || {};
  if (clean(body.website)) {
    return res.status(200).json({ ok: true });
  }

  const nome = clean(body.nome, 200);
  const email = clean(body.email, 200).toLowerCase();
  const telefone = clean(body.telefone, 40);
  const empresa = clean(body.empresa, 200);
  const mensagem = clean(body.mensagem, 4000);
  const pagina = clean(body.pagina, 300);
  const landing = clean(body.landing, 500) || clean(body.pagina_de_origem, 500);
  const pagina_de_origem = landing || pagina;
  const attribution = classifyTraffic({
    utm_source: clean(body.utm_source, 200),
    utm_medium: clean(body.utm_medium, 200),
    utm_campaign: clean(body.utm_campaign, 200),
    gclid: clean(body.gclid, 500),
    fbclid: clean(body.fbclid, 500),
    ttclid: clean(body.ttclid, 500),
    referrer_origem: clean(body.referrer_origem, 2000),
  });
  const classification = resolveClassification(body);

  if (!nome || !email || !telefone || !empresa || !validEmail(email)) {
    return res.status(400).json({ ok: false, message: 'Preencha nome, email, WhatsApp e empresa.' });
  }

  if (clean(body.faturamento_mensal_faixa, 80) && !FATURAMENTO_VALUES.has(clean(body.faturamento_mensal_faixa, 80))) {
    return res.status(400).json({ ok: false, message: 'Selecione uma faixa de faturamento válida.' });
  }
  if (clean(body.principal_gargalo, 80) && !GARGALO_VALUES.has(clean(body.principal_gargalo, 80))) {
    return res.status(400).json({ ok: false, message: 'Selecione um gargalo válido.' });
  }
  if (clean(body.frente_de_interesse, 80) && !FRENTE_VALUES.has(clean(body.frente_de_interesse, 80))) {
    return res.status(400).json({ ok: false, message: 'Selecione uma frente de interesse válida.' });
  }

  if (classification.diagnostico) {
    if (!classification.faturamento_mensal_faixa || !classification.principal_gargalo) {
      return res.status(400).json({ ok: false, message: 'Selecione o faturamento mensal e o principal gargalo.' });
    }
  } else if (!mensagem) {
    return res.status(400).json({ ok: false, message: 'Preencha nome, email, WhatsApp, empresa e mensagem.' });
  }

  const token = process.env.HUBSPOT_PRIVATE_APP_TOKEN;
  if (!token) {
    console.error('[leads] HUBSPOT_PRIVATE_APP_TOKEN ausente');
    return res.status(500).json({ ok: false, message: 'Configuração do servidor incompleta.' });
  }

  const { firstname, lastname } = splitName(nome);
  const lead = {
    nome,
    email,
    telefone,
    empresa,
    mensagem,
    interesse: classification.interesse,
    pagina,
    pagina_de_origem,
    frente_de_interesse: classification.frente_de_interesse,
    faturamento_mensal_faixa: classification.faturamento_mensal_faixa,
    principal_gargalo: classification.principal_gargalo,
    landing,
    utm_source: clean(body.utm_source, 200),
    utm_medium: clean(body.utm_medium, 200),
    utm_campaign: clean(body.utm_campaign, 200),
    utm_content: clean(body.utm_content, 200),
    utm_term: clean(body.utm_term, 200),
    gclid: clean(body.gclid, 500),
    fbclid: clean(body.fbclid, 500),
    ttclid: clean(body.ttclid, 500),
    referrer_origem: clean(body.referrer_origem, 2000),
    tipo_de_trafego: attribution.tipo_de_trafego,
    canal_de_aquisicao: attribution.canal_de_aquisicao,
    dealName: [empresa || nome, classification.interesse || 'Diagnóstico'].filter(Boolean).join('. '),
  };

  try {
    const contactId = await saveContact(token, compactProperties({
      email,
      firstname,
      lastname,
      phone: telefone,
      mobilephone: telefone,
      company: empresa,
      frente_de_interesse: lead.frente_de_interesse,
      faturamento_mensal_faixa: lead.faturamento_mensal_faixa,
      principal_gargalo: lead.principal_gargalo,
      pagina_de_origem: lead.pagina_de_origem,
      utm_source: lead.utm_source,
      utm_medium: lead.utm_medium,
      utm_campaign: lead.utm_campaign,
      utm_content: lead.utm_content,
      utm_term: lead.utm_term,
      gclid: lead.gclid,
      fbclid: lead.fbclid,
      referrer_origem: lead.referrer_origem,
      tipo_de_trafego: lead.tipo_de_trafego,
      canal_de_aquisicao: lead.canal_de_aquisicao,
    }));

    const isCareer = lead.interesse === 'Carreiras';
    const deal = isCareer ? null : await saveDeal(token, contactId, lead);
    const noteId = await saveNote(token, lead, contactId, deal?.id);
    const companyId = await saveCompany(token, lead, contactId, deal?.id);

    return res.status(200).json({
      ok: true,
      contactId,
      note: Boolean(noteId),
      deal: Boolean(deal?.id),
      dealCreated: Boolean(deal?.created),
      companyId: companyId || null,
    });
  } catch (error) {
    console.error('[leads] HubSpot', error.action || '', error.status || '', error.message);
    return res.status(502).json({ ok: false, message: 'Não foi possível enviar agora. Tente de novo ou chame no WhatsApp.' });
  }
}
