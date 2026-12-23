import { useState } from 'react';
import Layout from '../components/site/Layout';
import LeadForm from '../components/site/LeadForm';
import { faqSchema } from '../lib/seo';

const faqs = [
  {
    q: 'O diagnóstico tem custo ou exige contrato?',
    a: 'Não. São 30 minutos para analisar seu cenário. Se não houver encaixe, a conversa termina ali.',
  },
  {
    q: 'Preciso contratar os 3 pilares juntos?',
    a: 'Não. Muitas empresas começam por uma frente (como Performance, RevOps/Dados ou Shopify/Automações) e expandem conforme o resultado aparece.',
  },
  {
    q: 'Qual o valor do investimento?',
    a: 'Definido depois do diagnóstico, conforme o escopo real da operação. Não trabalhamos com tabela genérica que não respeita o tamanho do problema.',
  },
  {
    q: 'Vocês atendem fora de São Paulo?',
    a: 'Sim. O atendimento é 100% remoto para empresas em todo o Brasil desde 2017.',
  },
];

function ContatoFaq() {
  const [open, setOpen] = useState(0);

  return (
    <div className="dx-faq-list">
      {faqs.map((item, index) => {
        const expanded = open === index;
        return (
          <div className={`dx-faq-item${expanded ? ' is-open' : ''}`} key={item.q}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span>{item.q}</span>
                <i aria-hidden="true">{expanded ? '−' : '+'}</i>
              </button>
            </h3>
            {expanded ? <p>{item.a}</p> : null}
          </div>
        );
      })}
    </div>
  );
}

export default function Contato() {
  return (
    <Layout
      title="Diga onde a sua operação trava ou perde receita | GTX"
      description="30 minutos de conversa técnica, sem contrato e sem apresentação genérica. Retorno em horário comercial."
      crumbs={[{ href: '/', label: 'Início' }, { href: '/contato', label: 'Contato' }]}
      showCrumbs={false}
      jsonLd={[faqSchema(faqs)]}
    >
      <div className="dx-page">
        <section className="dx-hero">
          <div className="dx-wrap dx-grid">
            <div>
              <p className="dx-eyebrow">Diagnóstico de Receita</p>
              <h1>Diga onde a sua operação trava ou <em>perde receita.</em></h1>
              <p className="dx-lead">30 minutos de conversa técnica, sem contrato e sem apresentação genérica. Retorno em horário comercial.</p>
              <div className="dx-expect">
                <p className="dx-expect-title">O que esperar dos 30 minutos</p>
                <ul>
                  <li>Leitura do funil, dos canais de aquisição e da qualidade dos dados.</li>
                  <li>Onde a receita está travada ou vazando hoje.</li>
                  <li>Se não houver encaixe, a conversa termina ali.</li>
                </ul>
              </div>
              <div className="dx-direct">
                <a href="https://wa.me/5519990122773">WhatsApp +55 19 99012 2773</a>
                <a href="mailto:contato@agenciagtx.com.br">contato@agenciagtx.com.br</a>
              </div>
            </div>
            <LeadForm page="/contato" variant="diagnostico" />
          </div>
        </section>

        <section className="dx-faq">
          <div className="dx-wrap dx-faq-grid">
            <div>
              <p className="dx-eyebrow">Dúvidas comuns</p>
              <h2>O que normalmente perguntam antes de agendar.</h2>
            </div>
            <ContatoFaq />
          </div>
        </section>
      </div>
    </Layout>
  );
}
