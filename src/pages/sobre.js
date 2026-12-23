import Image from 'next/image';
import Layout from '../components/site/Layout';
import GtxButton from '../components/gtx/GtxButton';
import { GTX_WHATSAPP_HREF } from '../lib/gtxContact';
import styles from '../styles/casesSobre.module.css';

const FACTS = [
  { value: '2017', label: 'Operação contínua.' },
  { value: 'Brasil', label: 'Atendimento remoto nacional.' },
  { value: '30 min', label: 'Diagnóstico direto, sem contrato.' },
];

const PRINCIPLES = [
  {
    n: '01',
    title: 'Diagnóstico primeiro',
    text: '30 minutos, e pode terminar em não.',
  },
  {
    n: '02',
    title: 'Dado com origem',
    text: 'Número sem origem não entra na conversa.',
  },
  {
    n: '03',
    title: 'Dizer não',
    text: 'Se não cabe, a conversa acaba ali.',
  },
];

export default function SobrePage() {
  return (
    <Layout
      variant="gtx"
      title="Sobre a GTX | RevOps, Dados e Performance"
      description="Guilherme Teixeira conduz a GTX em arquitetura de dados, RevOps, sistemas críticos e performance comercial desde 2017."
      crumbs={[{ href: '/', label: 'Início' }, { href: '/sobre', label: 'Sobre' }]}
    >
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className="gtx-wrap">
            <div className={styles.heroGrid}>
              <div>
                <div className={styles.heroMeta}>
                  <div className="gtx-eyebrow">Sobre a GTX</div>
                  <p className={styles.kicker}>RevOps · Dados · Performance</p>
                </div>
                <h1>Quem opera a GTX.<br /><em>Desde 2017.</em></h1>
                <p className={styles.heroLead}>Arquitetura de dados, RevOps e performance comercial, com conversa direta.</p>
                <div className="gtx-actions">
                  <GtxButton href="/contato">Pedir diagnóstico</GtxButton>
                  <GtxButton href="/cases" variant="line-light">Ver os cases</GtxButton>
                </div>
              </div>
              <article className={`gtx-live ${styles.heroPanel}`}>
                <span className="gtx-badge-num">GTX</span>
                <strong>Autoridade na operação.</strong>
                <p>Sistemas críticos, dado confiável e crescimento com margem.</p>
              </article>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.deep}`} aria-label="Guilherme Teixeira">
          <div className={`gtx-wrap ${styles.founder}`}>
            <figure className={styles.photoFrame}>
              <Image
                className={styles.photo}
                src="/brand/guilherme-studio.png"
                alt="Guilherme Teixeira, fundador da Agência GTX"
                width={720}
                height={1080}
                sizes="(max-width: 980px) 92vw, 460px"
                priority
              />
            </figure>
            <div>
              <div className="gtx-eyebrow">Fundador</div>
              <h2>Guilherme Teixeira.</h2>
              <p className={styles.role}>Fundador da Agência GTX.</p>
              <p className={styles.bio}>Autoridade executiva em arquitetura de dados, RevOps, sistemas críticos e performance comercial desde 2017.</p>
              <p className={styles.bio}>A conversa é direta, com quem executa. O atendimento é remoto, no Brasil.</p>
              <div className="gtx-actions">
                <GtxButton href="/contato">Pedir diagnóstico</GtxButton>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.night}`}>
          <div className="gtx-wrap">
            <div className={styles.facts}>
              {FACTS.map((item) => (
                <article key={item.value} className={`gtx-live ${styles.fact}`}>
                  <b>{item.value}</b>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.surface}`}>
          <div className="gtx-wrap">
            <div className={styles.head}>
              <div className="gtx-eyebrow">Como trabalha</div>
              <h2>Três regras. Pouco texto.</h2>
              <p>O método cabe em uma conversa curta e em uma entrega no fluxo atual.</p>
            </div>
            <div className={styles.principles}>
              {PRINCIPLES.map((item) => (
                <article key={item.n} className={`gtx-live ${styles.principle}`}>
                  <span className="gtx-badge-num">{item.n}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.night} ${styles.cta}`}>
          <div className="gtx-wrap">
            <div className="gtx-eyebrow">Próximo passo</div>
            <h2>Onde a operação trava hoje?</h2>
            <p>30 minutos, sem compromisso de contrato.</p>
            <div className={styles.ctaActions}>
              <GtxButton href="/contato">Agendar diagnóstico</GtxButton>
              <GtxButton href={GTX_WHATSAPP_HREF} variant="line-light">Falar no WhatsApp</GtxButton>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
