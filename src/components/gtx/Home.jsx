import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import GtxButton from './GtxButton';
import { GTX_WHATSAPP_HREF } from '../../lib/gtxContact';

const PILLARS = [
  {
    id: 'aquisicao',
    n: '01',
    title: 'Aquisição & Performance',
    items: ['Mídia paga', 'Loja que converte', 'Funil com margem'],
    detail: 'Gestão de mídia paga, loja de alta conversão e funis orientados a margem.',
    href: '/solucoes#aquisicao',
    icon: 'acquire',
  },
  {
    id: 'revops',
    n: '02',
    title: 'RevOps, Dados & Inteligência',
    items: ['Atribuição confiável', 'CRM organizado', 'Painel executivo'],
    detail: 'Atribuição confiável, CRM estruturado, painéis executivos e proteção da margem.',
    href: '/solucoes#revops',
    icon: 'revops',
  },
  {
    id: 'engenharia',
    n: '03',
    title: 'Engenharia & Sistemas',
    items: ['Integrações', 'Automações', 'Sistemas sob medida'],
    detail: 'Integrações, automações no fluxo atual e sistemas pensados para vender e operar.',
    href: '/solucoes#engenharia',
    icon: 'build',
  },
];

const STEPS = [
  { n: '01', title: 'Diagnóstico', text: '30 minutos, direto com quem executa.' },
  { n: '02', title: 'Arquitetura', text: 'O que entra agora, e o que fica depois.' },
  { n: '03', title: 'Implementação', text: 'Entrega no fluxo que o time já usa.' },
  { n: '04', title: 'Governança', text: 'Leitura semanal e ajuste com dado real.' },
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
    <div className="gtx-hero-stack">
      {PILLARS.map((pillar, index) => (
        <div key={pillar.id} className="gtx-hero-stack-item">
          <article className="gtx-live gtx-hero-card">
            <div className="gtx-hero-card-top">
              <span className="gtx-badge-num">{pillar.n}</span>
              <span className="gtx-ico">
                <PillarIcon name={pillar.icon} />
              </span>
            </div>
            <h3>{pillar.title}</h3>
          </article>
          {index < PILLARS.length - 1 ? (
            <span className="gtx-hero-join" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 5v14" />
                <path d="M7 14l5 5 5-5" />
              </svg>
            </span>
          ) : null}
        </div>
      ))}
      <span className="gtx-hero-join" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M12 5v14" />
          <path d="M7 14l5 5 5-5" />
        </svg>
      </span>
      <article className="gtx-hero-result">
        <span className="gtx-mono">Resultado</span>
        <strong>Crescimento previsível</strong>
      </article>
    </div>
  );
}

export function HomeHero() {
  return (
    <section className="gtx-hero gtx-night">
      <div className="gtx-wrap gtx-hero-grid">
        <div>
          <div className="gtx-eyebrow">RevOps · Dados · Performance</div>
          <h1>Crescimento previsível.<br /><em>Da campanha ao caixa.</em></h1>
          <p className="gtx-lead">A GTX opera o motor comercial inteiro, da campanha à margem no caixa.</p>
          <div className="gtx-actions">
            <GtxButton href="/contato">Pedir diagnóstico</GtxButton>
            <GtxButton href="/solucoes" variant="line-light">Ver os 3 pilares</GtxButton>
          </div>
        </div>
        <HeroStack />
      </div>
    </section>
  );
}

export function HomeFacts() {
  return (
    <section className="gtx-night gtx-facts-wrap">
      <div className="gtx-wrap">
        <div className="gtx-facts">
          <article className="gtx-live gtx-fact">
            <b>2017</b>
            <span>Operação contínua.</span>
          </article>
          <article className="gtx-live gtx-fact">
            <b>Brasil</b>
            <span>Atendimento remoto nacional.</span>
          </article>
          <article className="gtx-live gtx-fact">
            <b>30 min</b>
            <span>Diagnóstico direto, sem contrato.</span>
          </article>
        </div>
      </div>
    </section>
  );
}

export function HomeProblem() {
  return (
    <section className="gtx-deep">
      <div className="gtx-wrap">
        <div className="gtx-sec-head">
          <div className="gtx-eyebrow">Ponto cego</div>
          <h2>O gargalo é arquitetura.</h2>
        </div>
        <div className="gtx-grid3 gtx-probs">
          <article className="gtx-live gtx-prob">
            <span className="gtx-badge-num">01</span>
            <h3>Mídia sem margem</h3>
            <p>O painel celebra ROAS enquanto o caixa aperta.</p>
          </article>
          <article className="gtx-live gtx-prob">
            <span className="gtx-badge-num">02</span>
            <h3>Dados fragmentados</h3>
            <p>CRM, loja e financeiro não conversam.</p>
          </article>
          <article className="gtx-live gtx-prob">
            <span className="gtx-badge-num">03</span>
            <h3>Vazamento silencioso</h3>
            <p>Leads sem retorno corroem a conversão.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function HomePillars({ compact = false }) {
  const [active, setActive] = useState(0);

  return (
    <section className="gtx-paper" id="solucoes">
      <div className="gtx-wrap">
        {compact ? (
          <p className="gtx-muted gtx-extra gtx-compact-lead">Comece pelo gargalo mais urgente.</p>
        ) : (
          <div className="gtx-sec-head">
            <div className="gtx-eyebrow">Como atuamos</div>
            <h2>Três pilares. Uma operação.</h2>
            <p className="gtx-lead gtx-muted">Comece pelo gargalo mais urgente.</p>
          </div>
        )}

        <div className="gtx-pillar-tabs" role="tablist" aria-label="Pilares">
          {PILLARS.map((pillar, index) => (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              id={`gtx-tab-${pillar.id}`}
              aria-selected={active === index}
              aria-controls={pillar.id}
              className={active === index ? 'is-active' : undefined}
              onClick={() => setActive(index)}
            >
              <span className="gtx-badge-num">{pillar.n}</span>
              {pillar.title}
            </button>
          ))}
        </div>

        <div className="gtx-grid3 gtx-pillars">
          {PILLARS.map((pillar, index) => (
            <article
              key={pillar.id}
              className={`gtx-live gtx-pillar${active === index ? ' is-active' : ''}`}
              id={pillar.id}
              role="tabpanel"
              aria-labelledby={`gtx-tab-${pillar.id}`}
            >
              <div className="gtx-pillar-top">
                <span className="gtx-badge-num">{pillar.n}</span>
                <span className="gtx-ico">
                  <PillarIcon name={pillar.icon} />
                </span>
              </div>
              <h3>{pillar.title}</h3>
              {compact ? <p>{pillar.detail}</p> : null}
              <ul>
                {pillar.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="gtx-more" href={pillar.href}>Ver o pilar</Link>
            </article>
          ))}
        </div>

        {compact ? null : (
          <div className="gtx-actions">
            <GtxButton href="/solucoes" variant="line-dark">Explorar as soluções</GtxButton>
          </div>
        )}
      </div>
    </section>
  );
}

export function HomeCases() {
  return (
    <section className="gtx-surface">
      <div className="gtx-wrap">
        <div className="gtx-sec-head">
          <div className="gtx-eyebrow">Cases selecionados</div>
          <h2>Entrega com nome.</h2>
          <p className="gtx-lead gtx-muted">Projetos reais, com conta conferida.</p>
        </div>

        <article className="gtx-live gtx-case">
          <div className="gtx-case-txt">
            <div className="gtx-mono gtx-tag">Shopify · Loja online</div>
            <h3>Fine Tune on Minis</h3>
            <p>Loja Shopify sob medida, do catálogo ao checkout.</p>
            <Link className="gtx-more" href="/cases/fine-tune-on-minis">Ver o case</Link>
          </div>
          <div className="gtx-case-vis">
            <Image className="gtx-shot gtx-shot-main" src="/vitrine/ft-home-desktop-fold.jpg" alt="Home da loja Fine Tune on Minis" width={1920} height={1200} sizes="(max-width: 860px) 92vw, 520px" />
            <Image className="gtx-shot gtx-shot-sub" src="/vitrine/ft-pdp-desktop-fold.jpg" alt="Página de produto da Fine Tune on Minis" width={1920} height={1200} sizes="(max-width: 860px) 62vw, 340px" />
          </div>
        </article>

        <article className="gtx-live gtx-case is-rev">
          <div className="gtx-case-vis is-fl">
            <Image className="gtx-shot gtx-shot-main" src="/vitrine/fl-d-fold.jpg" alt="Página de produto da Fluido e Pool" width={1440} height={900} sizes="(max-width: 860px) 86vw, 480px" />
            <Image className="gtx-shot gtx-shot-phone" src="/vitrine/fl-m-fold.jpg" alt="Fluido e Pool no celular" width={390} height={844} sizes="(max-width: 860px) 28vw, 140px" />
          </div>
          <div className="gtx-case-txt">
            <div className="gtx-mono gtx-tag">Shopify · Produto único</div>
            <h3>Fluido e Pool</h3>
            <p>Loja de produto único, rápida no celular.</p>
          </div>
        </article>

        <div className="gtx-grid3 gtx-minis">
          <article className="gtx-live gtx-mini">
            <div className="gtx-logo-box">
              <Image src="/vitrine/logosneakers.png" alt="Sneaker Society" width={700} height={360} sizes="200px" />
            </div>
            <small className="gtx-mono">Performance</small>
            <h4>Sneaker Society</h4>
            <p>Mesma verba, faturamento de R$ 19 mil para mais de R$ 60 mil.</p>
            <Link className="gtx-more" href="/cases/sneaker-society">Ver o case</Link>
          </article>
          <article className="gtx-live gtx-mini">
            <div className="gtx-logo-box">
              <Image src="/vitrine/logofl.png" alt="Frasco Life" width={600} height={199} sizes="200px" />
            </div>
            <small className="gtx-mono">Cliente GTX</small>
            <h4>Frasco Life</h4>
            <p>Operação industrial nos canais digitais.</p>
          </article>
          <article className="gtx-live gtx-mini">
            <div className="gtx-logo-box is-dark">
              <Image src="/vitrine/logojsete.png" alt="Jsete" width={600} height={325} sizes="200px" />
            </div>
            <small className="gtx-mono">Cliente GTX</small>
            <h4>Jsete</h4>
            <p>Da loja física para a loja online.</p>
          </article>
        </div>
        <div className="gtx-actions">
          <GtxButton href="/cases" variant="line-dark">Ver todos os cases</GtxButton>
        </div>
      </div>
    </section>
  );
}

export function HomeMethod({ compact = false }) {
  const [active, setActive] = useState(0);

  return (
    <section className="gtx-paper" id="metodologia">
      <div className="gtx-wrap">
        {compact ? null : (
          <div className="gtx-sec-head">
            <div className="gtx-eyebrow">Metodologia</div>
            <h2>Começamos pelo diagnóstico.</h2>
            <p className="gtx-lead gtx-muted">Entendemos o gargalo antes de propor escopo.</p>
          </div>
        )}

        <div className="gtx-method-nav" role="tablist" aria-label="Etapas">
          {STEPS.map((step, index) => (
            <button
              key={step.n}
              type="button"
              role="tab"
              aria-selected={active === index}
              className={active === index ? 'is-active' : undefined}
              onClick={() => setActive(index)}
            >
              {step.n}
            </button>
          ))}
        </div>

        <div className="gtx-grid4 gtx-steps">
          {STEPS.map((step, index) => (
            <button
              key={step.n}
              type="button"
              className={`gtx-live gtx-step${active === index ? ' is-active' : ''}`}
              onClick={() => setActive(index)}
            >
              <span className="gtx-badge-num">{step.n}</span>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
            </button>
          ))}
        </div>
        {compact ? null : (
          <div className="gtx-actions">
            <GtxButton href="/metodologia" variant="line-dark">Ver a metodologia</GtxButton>
          </div>
        )}
      </div>
    </section>
  );
}

export function HomeCta() {
  return (
    <section className="gtx-night gtx-cta">
      <div className="gtx-wrap">
        <div className="gtx-eyebrow">Próximo passo</div>
        <h2>Onde a operação trava hoje?</h2>
        <p className="gtx-lead">30 minutos, sem compromisso de contrato.</p>
        <div className="gtx-actions">
          <GtxButton href="/contato">Agendar diagnóstico</GtxButton>
          <GtxButton href={GTX_WHATSAPP_HREF} variant="line-light">Falar no WhatsApp</GtxButton>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeFacts />
      <HomeProblem />
      <HomePillars />
      <HomeCases />
      <HomeMethod />
      <HomeCta />
    </>
  );
}
