import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { trackGaEvent } from '../../lib/ga4';
import {
  FATURAMENTO_OPTIONS,
  GARGALO_OPTIONS,
  frenteFromGargalo,
} from '../../lib/leadHubspot';

const defaultOptions = [
  { value: 'Implantação de IA', label: 'Implantação de IA' },
  { value: 'Gestão de redes sociais', label: 'Gestão de redes sociais' },
  { value: 'Gestão de tráfego pago', label: 'Gestão de tráfego pago' },
  { value: 'Mais de um', label: 'Mais de um' },
];

export function readAttribution() {
  const params = new URLSearchParams(window.location.search);
  const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid'];
  let stored = {};
  try {
    stored = JSON.parse(sessionStorage.getItem('gtx_utm') || '{}');
  } catch (error) {
    stored = {};
  }
  keys.forEach((key) => {
    const value = params.get(key);
    if (value) stored[key] = value;
  });
  if (!stored.landing) stored.landing = window.location.pathname;
  sessionStorage.setItem('gtx_utm', JSON.stringify(stored));
  return stored;
}

async function submitLead(payload) {
  const response = await fetch('/api/leads', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await response.json().catch(() => ({}));
  return { response, body };
}

function DiagnosticoForm({ page }) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [gargalo, setGargalo] = useState('');

  useEffect(() => {
    readAttribution();
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (!gargalo) {
      setError('Selecione o principal gargalo hoje.');
      return;
    }
    setSending(true);
    setError('');
    const data = new FormData(form);
    const attribution = readAttribution();
    const payload = {
      nome: data.get('nome'),
      email: data.get('email'),
      telefone: data.get('telefone'),
      empresa: data.get('empresa'),
      mensagem: data.get('mensagem'),
      faturamento_mensal_faixa: data.get('faturamento_mensal_faixa'),
      principal_gargalo: gargalo,
      frente_de_interesse: frenteFromGargalo(gargalo),
      pagina: page,
      pagina_de_origem: page || attribution.landing,
      website: data.get('website'),
      ...attribution,
    };

    try {
      const { response, body } = await submitLead(payload);
      if (!response.ok || !body.ok) {
        setError(body.message || 'Não foi possível enviar. Tente de novo ou chame no WhatsApp.');
        setSending(false);
        return;
      }
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'Lead', { content_name: page });
      }
      trackGaEvent('generate_lead', { event_label: page });
      router.push('/obrigado');
    } catch (err) {
      setError('Não foi possível enviar. Tente de novo ou chame no WhatsApp.');
      setSending(false);
    }
  };

  return (
    <form className="dx-form" onSubmit={onSubmit} noValidate>
      <div className="dx-pair">
        <label>
          Nome completo
          <input name="nome" autoComplete="name" placeholder="Seu nome" required />
        </label>
        <label>
          E-mail corporativo
          <input name="email" type="email" autoComplete="email" placeholder="nome@empresa.com.br" required />
        </label>
      </div>
      <div className="dx-pair">
        <label>
          WhatsApp
          <input name="telefone" type="tel" autoComplete="tel" placeholder="(00) 00000 0000" required />
        </label>
        <label>
          Empresa / Site
          <input name="empresa" autoComplete="organization" placeholder="empresa.com.br" required />
        </label>
      </div>
      <label>
        Faturamento mensal aproximado
        <select name="faturamento_mensal_faixa" required defaultValue="">
          <option value="" disabled>Selecione a faixa</option>
          {FATURAMENTO_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </label>
      <fieldset className="dx-gargalo">
        <legend>Principal gargalo hoje</legend>
        <div className="dx-chips">
          {GARGALO_OPTIONS.map((option) => (
            <label key={option.value} className={gargalo === option.value ? 'is-on' : undefined}>
              <input
                type="radio"
                name="principal_gargalo"
                value={option.value}
                checked={gargalo === option.value}
                onChange={() => setGargalo(option.value)}
                required
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label>
        Contexto breve
        <textarea name="mensagem" placeholder="Conte em poucas linhas onde a operação pesa." />
      </label>
      <div className="hp" aria-hidden="true">
        <label>
          Site
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="dx-submit" type="submit" disabled={sending}>
        <span>{sending ? 'Enviando' : 'Solicitar diagnóstico de 30 minutos'}</span>
        <span className="dx-submit-circ" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17L17 7" />
            <path d="M8 7h9v9" />
          </svg>
        </span>
      </button>
      {error ? <p className="dx-error" role="alert">{error}</p> : null}
      <a className="dx-wa" href="https://wa.me/5519990122773">Chamar direto no WhatsApp →</a>
    </form>
  );
}

export default function LeadForm({
  page,
  interesse,
  messageLabel = 'Onde a operação pesa',
  submitLabel = 'Pedir diagnóstico',
  showInteresse = true,
  variant = 'legacy',
}) {
  const router = useRouter();
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  if (variant === 'diagnostico') {
    return <DiagnosticoForm page={page} />;
  }

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    setSending(true);
    setError('');
    const data = new FormData(form);
    const attribution = readAttribution();
    const payload = {
      nome: data.get('nome'),
      email: data.get('email'),
      telefone: data.get('telefone'),
      empresa: data.get('empresa'),
      mensagem: data.get('mensagem'),
      interesse: interesse || data.get('interesse'),
      pagina: page,
      pagina_de_origem: page || attribution.landing,
      website: data.get('website'),
      ...attribution,
    };

    try {
      const { response, body } = await submitLead(payload);
      if (!response.ok || !body.ok) {
        setError(body.message || 'Não foi possível enviar. Tente de novo ou chame no WhatsApp.');
        setSending(false);
        return;
      }
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'Lead', { content_name: page });
      }
      trackGaEvent('generate_lead', { event_label: page });
      router.push('/obrigado');
    } catch (err) {
      setError('Não foi possível enviar. Tente de novo ou chame no WhatsApp.');
      setSending(false);
    }
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="pair">
        <label>
          Nome
          <input name="nome" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className="pair">
        <label>
          WhatsApp
          <input name="telefone" type="tel" autoComplete="tel" required />
        </label>
        <label>
          Empresa
          <input name="empresa" autoComplete="organization" required />
        </label>
      </div>
      {showInteresse && !interesse ? (
        <label>
          Interesse
          <select name="interesse" required defaultValue="">
            <option value="" disabled>Escolher</option>
            {defaultOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </label>
      ) : null}
      <label>
        {messageLabel}
        <textarea name="mensagem" required />
      </label>
      <div className="hp" aria-hidden="true">
        <label>
          Site
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <button className="btn" type="submit" disabled={sending}>
        {sending ? 'Enviando' : submitLabel}
      </button>
      {error ? <p className="error" role="alert">{error}</p> : null}
    </form>
  );
}
