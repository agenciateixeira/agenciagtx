import { useState } from 'react';
import Layout from '../components/site/Layout';
import GtxButton from '../components/gtx/GtxButton';
import { GTX_WHATSAPP_HREF } from '../lib/gtxContact';
import styles from '../styles/solucoesMetodologia.module.css';

const STEPS = [
  {
    n: '01',
    title: 'Diagnóstico',
    text: '30 minutos, direto com quem executa.',
    detail: 'Conversa sobre aquisição, dados e operação. Se não couber, paramos ali.',
    items: [
      { title: 'Funil atual', text: 'Onde a demanda entra.' },
      { title: 'Dados reais', text: 'O que o caixa mostra.' },
      { title: 'Encaixe claro', text: 'Seguir ou encerrar.' },
    ],
  },
  {
    n: '02',
    title: 'Arquitetura',
    text: 'O que entra agora, e o que fica depois.',
    detail: 'Mapa curto do agora, do depois e do que não entra.',
    items: [
      { title: 'Escopo curto', text: 'O gargalo urgente.' },
      { title: 'Fora do plano', text: 'O que pode esperar.' },
      { title: 'Ordem certa', text: 'Primeiro o que trava.' },
    ],
  },
  {
    n: '03',
    title: 'Implementação',
    text: 'Entrega no fluxo que o time já usa.',
    detail: 'Produção nas ferramentas atuais. Sem sistema paralelo.',
    items: [
      { title: 'CRM e loja', text: 'No canal atual.' },
      { title: 'Rotina automática', text: 'Menos cópia manual.' },
      { title: 'Time no fluxo', text: 'Adoção no dia a dia.' },
    ],
  },
  {
    n: '04',
    title: 'Governança',
    text: 'Leitura semanal e ajuste com dado real.',
    detail: 'O que ficou no ar entra na leitura da semana.',
    items: [
      { title: 'Painel semanal', text: 'Número com origem.' },
      { title: 'Ajuste contínuo', text: 'Corte do que não usa.' },
      { title: 'Evolução guiada', text: 'Próximo passo com dado.' },
    ],
  },
];

const OUTCOMES = [
  { n: '01', title: 'Agora', text: 'O gargalo urgente.' },
  { n: '02', title: 'Depois', text: 'O que pode esperar.' },
  { n: '03', title: 'Fora', text: 'O que não entra.' },
];

export default function Metodologia() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <Layout
      variant="gtx"
      title="Metodologia | GTX"
      description="Começamos pelo diagnóstico. 30 minutos, sem contrato."
      crumbs={[{ href: '/', label: 'Início' }, { href: '/metodologia', label: 'Metodologia' }]}
    >
      <div className={styles.page}>
        <section className={`gtx-night ${styles.hero}`}>
          <div className={`gtx-wrap ${styles.heroGrid}`}>
            <div>
              <div className="gtx-eyebrow">Metodologia</div>
              <h1>Começamos pelo<br /><em>diagnóstico.</em></h1>
              <p className={styles.heroLead}>Entendemos o gargalo antes de propor escopo.</p>
              <div className="gtx-actions">
                <GtxButton href="/contato">Pedir diagnóstico</GtxButton>
                <GtxButton href="/solucoes" variant="line-light">Ver os 3 pilares</GtxButton>
              </div>
            </div>
            <div className={styles.heroStack}>
              {STEPS.map((item, index) => (
                <div key={item.n}>
                  <button
                    type="button"
                    className={`gtx-live ${styles.heroCard}${active === index ? ' is-active' : ''}`}
                    onClick={() => setActive(index)}
                  >
                    <div className={styles.heroCardTop}>
                      <span className="gtx-badge-num">{item.n}</span>
                    </div>
                    <h3>{item.title}</h3>
                  </button>
                  {index < STEPS.length - 1 ? (
                    <span className={styles.heroJoin} aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M12 5v14" />
                        <path d="M7 14l5 5 5-5" />
                      </svg>
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="gtx-paper">
          <div className="gtx-wrap">
            <div className={styles.sectionHead}>
              <div className="gtx-eyebrow">As 4 etapas</div>
              <h2>Do diagnóstico à governança.</h2>
              <p className={`${styles.sectionLead} gtx-muted`}>Cada etapa cabe em uma decisão clara.</p>
            </div>

            <div className={styles.stepNav} role="tablist" aria-label="Etapas">
              {STEPS.map((item, index) => (
                <button
                  key={item.n}
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  className={active === index ? styles.isActive : undefined}
                  onClick={() => setActive(index)}
                >
                  {item.n}
                </button>
              ))}
            </div>

            <div className={styles.grid4}>
              {STEPS.map((item, index) => (
                <button
                  key={item.n}
                  type="button"
                  className={`gtx-live ${styles.card}${active === index ? ' is-active' : ''}`}
                  onClick={() => setActive(index)}
                >
                  <span className="gtx-badge-num">{item.n}</span>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </button>
              ))}
            </div>

            <article className={`gtx-live ${styles.stepPanel}`}>
              <div>
                <span className="gtx-badge-num">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </div>
              <div className={styles.miniGrid}>
                {step.items.map((entry) => (
                  <div key={entry.title} className={`gtx-live ${styles.mini}`}>
                    <strong>{entry.title}</strong>
                    <span>{entry.text}</span>
                  </div>
                ))}
              </div>
            </article>

            <div className={styles.mobileDetails}>
              {STEPS.map((item) => (
                <article key={item.n} className={`gtx-live ${styles.mobileDetail}`}>
                  <span className="gtx-badge-num">{item.n}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                  {item.items.map((entry) => (
                    <div key={entry.title} className={`gtx-live ${styles.mini}`}>
                      <strong>{entry.title}</strong>
                      <span>{entry.text}</span>
                    </div>
                  ))}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="gtx-deep">
          <div className="gtx-wrap">
            <div className={styles.sectionHead}>
              <div className="gtx-eyebrow">O que sai</div>
              <h2>Clareza antes do escopo.</h2>
              <p className={styles.sectionLead}>O diagnóstico define o agora, o depois e o que fica de fora.</p>
            </div>
            <div className={styles.grid3}>
              {OUTCOMES.map((item) => (
                <article key={item.n} className={`gtx-live ${styles.plainCard}`}>
                  <span className="gtx-badge-num">{item.n}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`gtx-night ${styles.cta}`}>
          <div className="gtx-wrap">
            <div className="gtx-eyebrow">Próximo passo</div>
            <h2>Onde a operação trava hoje?</h2>
            <p className={styles.ctaLead}>30 minutos, sem compromisso de contrato.</p>
            <div className={`gtx-actions ${styles.ctaActions}`}>
              <GtxButton href="/contato">Agendar diagnóstico</GtxButton>
              <GtxButton href={GTX_WHATSAPP_HREF} variant="line-light">Falar no WhatsApp</GtxButton>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
