import { useEffect, useState } from 'react';
import Layout from '../components/site/Layout';
import GtxButton from '../components/gtx/GtxButton';
import { GTX_WHATSAPP_HREF } from '../lib/gtxContact';
import styles from '../styles/solucoesMetodologia.module.css';

const PILLARS = [
  {
    id: 'aquisicao',
    n: '01',
    title: 'Aquisição & Performance',
    line: 'Mídia, loja e funil lidos pela margem.',
    items: ['Mídia paga', 'Loja que converte', 'Funil com margem'],
    detailTitle: 'Demanda com margem.',
    detailLead: 'Meta, Google e LinkedIn, com leitura de caixa.',
    deliverables: [
      { title: 'Mídia paga', text: 'Verba no canal certo.' },
      { title: 'Loja online', text: 'Checkout mais claro.' },
      { title: 'Funil', text: 'Da campanha à margem.' },
    ],
    icon: 'acquire',
  },
  {
    id: 'revops',
    n: '02',
    title: 'RevOps, Dados & Inteligência',
    line: 'Dado confiável para decidir e proteger o caixa.',
    items: ['Atribuição confiável', 'CRM organizado', 'Painel executivo'],
    detailTitle: 'O caixa visível.',
    detailLead: 'CRM, atribuição e painel na mesma leitura.',
    deliverables: [
      { title: 'Atribuição', text: 'Origem do lead.' },
      { title: 'CRM', text: 'Funil organizado.' },
      { title: 'Painel', text: 'Margem executiva.' },
    ],
    icon: 'revops',
  },
  {
    id: 'engenharia',
    n: '03',
    title: 'Engenharia & Sistemas',
    line: 'Integração e automação no fluxo atual.',
    items: ['Integrações', 'Automações', 'Sistemas sob medida'],
    detailTitle: 'A operação conectada.',
    detailLead: 'Sistemas no fluxo que o time já usa.',
    deliverables: [
      { title: 'Integrações', text: 'Canais e ERP.' },
      { title: 'Automações', text: 'Rotina no fluxo.' },
      { title: 'Sistemas', text: 'Feitos para operar.' },
    ],
    icon: 'build',
  },
];

function PillarIcon({ name }) {
  const common = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.7',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  if (name === 'acquire') {
    return (
      <svg {...common}>
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <path d="M8 15l3.2-4.2 3 2.4L20 7" />
      </svg>
    );
  }

  if (name === 'revops') {
    return (
      <svg {...common}>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
        <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="3.5" y="4.5" width="17" height="12" rx="2" />
      <path d="M8 20h8" />
      <path d="M12 16.5V20" />
    </svg>
  );
}

function HeroStack() {
  return (
    <div className={styles.heroStack}>
      {PILLARS.map((pillar, index) => (
        <div key={pillar.id}>
          <article className={`gtx-live ${styles.heroCard}`}>
            <div className={styles.heroCardTop}>
              <span className="gtx-badge-num">{pillar.n}</span>
              <span className="gtx-ico">
                <PillarIcon name={pillar.icon} />
              </span>
            </div>
            <h3>{pillar.title}</h3>
          </article>
          {index < PILLARS.length - 1 ? (
            <span className={styles.heroJoin} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 5v14" />
                <path d="M7 14l5 5 5-5" />
              </svg>
            </span>
          ) : null}
        </div>
      ))}
      <span className={styles.heroJoin} aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 5v14" />
          <path d="M7 14l5 5 5-5" />
        </svg>
      </span>
      <article className={styles.heroResult}>
        <span className="gtx-mono">Resultado</span>
        <strong>Crescimento previsível</strong>
      </article>
    </div>
  );
}

export default function Solucoes() {
  const [active, setActive] = useState(0);
  const pillar = PILLARS[active];

  useEffect(() => {
    const applyHash = () => {
      const id = window.location.hash.replace('#', '');
      const index = PILLARS.findIndex((item) => item.id === id);
      if (index >= 0) setActive(index);
    };

    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  const selectPillar = (index) => {
    setActive(index);
    const id = PILLARS[index].id;
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }
    if (window.innerWidth > 980) {
      document.getElementById('solucoes-detalhe')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <Layout
      variant="gtx"
      title="Soluções | GTX"
      description="Três pilares da GTX: aquisição, RevOps e engenharia. Diagnóstico de 30 minutos, sem contrato."
      crumbs={[{ href: '/', label: 'Início' }, { href: '/solucoes', label: 'Soluções' }]}
    >
      <div className={styles.page}>
        <section className={`gtx-night ${styles.hero}`}>
          <div className={`gtx-wrap ${styles.heroGrid}`}>
            <div>
              <div className="gtx-eyebrow">RevOps · Dados · Performance</div>
              <h1>Três pilares.<br /><em>Uma operação.</em></h1>
              <p className={styles.heroLead}>Comece pelo gargalo mais urgente. Evolua para a arquitetura completa.</p>
              <div className="gtx-actions">
                <GtxButton href="/contato">Pedir diagnóstico</GtxButton>
                <GtxButton href="/metodologia" variant="line-light">Ver a metodologia</GtxButton>
              </div>
            </div>
            <HeroStack />
          </div>
        </section>

        <section className="gtx-paper">
          <div className="gtx-wrap">
            <div className={styles.sectionHead}>
              <div className="gtx-eyebrow">Como atuamos</div>
              <h2>Independentes na contratação.</h2>
              <p className={`${styles.sectionLead} gtx-muted`}>Integradas na execução.</p>
            </div>

            <div className={styles.tabs} role="tablist" aria-label="Pilares">
              {PILLARS.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`solucoes-tab-${item.id}`}
                  aria-selected={active === index}
                  aria-controls={item.id}
                  className={active === index ? styles.isActive : undefined}
                  onClick={() => selectPillar(index)}
                >
                  <span className="gtx-badge-num">{item.n}</span>
                  {item.title}
                </button>
              ))}
            </div>

            <div className={styles.grid3}>
              {PILLARS.map((item, index) => (
                <article
                  key={item.id}
                  id={item.id}
                  className={`gtx-live ${styles.card}${active === index ? ' is-active' : ''}`}
                  role="tabpanel"
                  aria-labelledby={`solucoes-tab-${item.id}`}
                  onClick={() => selectPillar(index)}
                >
                  <div className={styles.cardTop}>
                    <span className="gtx-badge-num">{item.n}</span>
                    <span className="gtx-ico">
                      <PillarIcon name={item.icon} />
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.line}</p>
                  <ul>
                    {item.items.map((entry) => (
                      <li key={entry}>{entry}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <article id="solucoes-detalhe" className={`gtx-live ${styles.detail}`}>
              <div className={styles.detailCopy}>
                <span className="gtx-badge-num">{pillar.n}</span>
                <h3>{pillar.detailTitle}</h3>
                <p>{pillar.detailLead}</p>
              </div>
              <div className={styles.miniGrid}>
                {pillar.deliverables.map((entry) => (
                  <div key={entry.title} className={`gtx-live ${styles.mini}`}>
                    <strong>{entry.title}</strong>
                    <span>{entry.text}</span>
                  </div>
                ))}
              </div>
            </article>

            <div className={styles.mobileDetails}>
              {PILLARS.map((item) => (
                <article key={item.id} className={`gtx-live ${styles.mobileDetail}`}>
                  <span className="gtx-badge-num">{item.n}</span>
                  <h3>{item.detailTitle}</h3>
                  <p>{item.detailLead}</p>
                  {item.deliverables.map((entry) => (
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
          <div className={`gtx-wrap ${styles.together}`}>
            <div className={styles.togetherCopy}>
              <div className="gtx-eyebrow">Arquitetura</div>
              <h2>Três frentes. Um motor.</h2>
              <p>A campanha alimenta o dado. O dado orienta o sistema.</p>
            </div>
            <div className={styles.flow}>
              {PILLARS.map((item) => (
                <article key={item.id} className={`gtx-live ${styles.flowItem}`}>
                  <span className="gtx-badge-num">{item.n}</span>
                  <strong>{item.title}</strong>
                </article>
              ))}
              <article className={styles.heroResult}>
                <span className="gtx-mono">Resultado</span>
                <strong>Crescimento previsível</strong>
              </article>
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
