import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Layout from '../components/site/Layout';
import GtxButton from '../components/gtx/GtxButton';
import { GTX_WHATSAPP_HREF } from '../lib/gtxContact';
import styles from '../styles/casesSobre.module.css';

const FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'aquisicao', label: 'Aquisição' },
  { id: 'revops', label: 'Dados e RevOps' },
  { id: 'shopify', label: 'Engenharia e Shopify' },
];

const FEATURED = [
  {
    id: 'fine-tune',
    filter: 'shopify',
    tag: 'Engenharia e Shopify',
    title: 'Fine Tune on Minis',
    text: 'Loja Shopify sob medida, do catálogo ao checkout.',
    href: '/cases/fine-tune-on-minis',
    main: { src: '/vitrine/ft-home-desktop-fold.jpg', alt: 'Home da loja Fine Tune on Minis', width: 1920, height: 1200 },
    sub: { src: '/vitrine/ft-pdp-desktop-fold.jpg', alt: 'Página de produto da Fine Tune on Minis', width: 1920, height: 1200 },
  },
  {
    id: 'fluido',
    filter: 'shopify',
    reverse: true,
    tag: 'Engenharia e Shopify',
    title: 'Fluido e Pool',
    text: 'Loja de produto único, rápida no celular.',
    main: { src: '/vitrine/fl-d-fold.jpg', alt: 'Página de produto da Fluido e Pool', width: 1440, height: 900 },
    phone: { src: '/vitrine/fl-m-fold.jpg', alt: 'Fluido e Pool no celular', width: 390, height: 844 },
  },
];

const MINIS = [
  {
    id: 'sneaker',
    filter: 'aquisicao',
    tag: 'Aquisição',
    title: 'Sneaker Society',
    text: 'Mesma verba, faturamento de R$ 19 mil para mais de R$ 60 mil.',
    href: '/cases/sneaker-society',
    logo: { src: '/vitrine/logosneakers.png', alt: 'Sneaker Society', width: 700, height: 360 },
  },
  {
    id: 'frasco',
    filter: 'revops',
    tag: 'Dados e RevOps',
    title: 'Frasco Life',
    text: 'Operação industrial nos canais digitais.',
    logo: { src: '/vitrine/logofl.png', alt: 'Frasco Life', width: 600, height: 199 },
  },
  {
    id: 'jsete',
    filter: 'aquisicao',
    tag: 'Aquisição',
    title: 'Jsete',
    text: 'Da loja física para a loja online.',
    logo: { src: '/vitrine/logojsete.png', alt: 'Jsete', width: 600, height: 325 },
    dark: true,
  },
];

export default function CasesPage() {
  const [filter, setFilter] = useState('todos');

  const featured = useMemo(
    () => FEATURED.filter((item) => filter === 'todos' || item.filter === filter),
    [filter],
  );
  const minis = useMemo(
    () => MINIS.filter((item) => filter === 'todos' || item.filter === filter),
    [filter],
  );
  const empty = featured.length === 0 && minis.length === 0;

  return (
    <Layout
      variant="gtx"
      title="Cases reais | GTX"
      description="Cases da GTX com nome, imagem e conta conferida. Fine Tune on Minis, Fluido e Pool, Sneaker Society, Frasco Life e Jsete."
      crumbs={[{ href: '/', label: 'Início' }, { href: '/cases', label: 'Cases' }]}
    >
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className="gtx-wrap">
            <div className={styles.heroGrid}>
              <div>
                <div className={styles.heroMeta}>
                  <div className="gtx-eyebrow">Cases reais</div>
                  <p className={styles.kicker}>RevOps · Dados · Performance</p>
                </div>
                <h1>Entrega com nome.<br /><em>Conta conferida.</em></h1>
                <p className={styles.heroLead}>Projetos reais, com imagem, logo e o que já está publicado.</p>
                <div className="gtx-actions">
                  <GtxButton href="/contato">Pedir diagnóstico</GtxButton>
                  <GtxButton href="#lista" variant="line-light">Ver os cases</GtxButton>
                </div>
              </div>
              <article className={`gtx-live ${styles.heroPanel}`}>
                <span className="gtx-badge-num">05</span>
                <strong>Cinco operações no ar.</strong>
                <p>Loja, mídia e canal digital, cada um com o recorte que cabe mostrar.</p>
              </article>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.surface}`} id="lista">
          <div className="gtx-wrap">
            <div className={styles.head}>
              <div className="gtx-eyebrow">Portfólio</div>
              <h2>Filtre pelo gargalo.</h2>
              <p>Aquisição, dados ou loja. O card mostra o trabalho, sem texto longo.</p>
            </div>

            <div className={styles.filters} role="tablist" aria-label="Filtros de cases">
              {FILTERS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === item.id}
                  className={`${styles.filter}${filter === item.id ? ` ${styles.filterActive}` : ''}`}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {empty ? (
              <p className={styles.empty}>Nenhum case neste filtro.</p>
            ) : null}

            <div className={styles.featured}>
              {featured.map((item) => (
                <article
                  key={item.id}
                  className={`gtx-live ${styles.feature}${item.reverse ? ` ${styles.featureReverse}` : ''}`}
                >
                  {item.reverse ? (
                    <>
                      <div className={`${styles.visual}${item.phone ? ' is-fl' : ''}`}>
                        <Image className={`${styles.shot} ${styles.shotMain}`} src={item.main.src} alt={item.main.alt} width={item.main.width} height={item.main.height} sizes="(max-width: 980px) 86vw, 480px" />
                        {item.phone ? (
                          <Image className={`${styles.shot} ${styles.shotPhone}`} src={item.phone.src} alt={item.phone.alt} width={item.phone.width} height={item.phone.height} sizes="(max-width: 980px) 28vw, 140px" />
                        ) : null}
                      </div>
                      <div className={styles.featureCopy}>
                        <div className={styles.tag}>{item.tag}</div>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                        {item.href ? <Link className={styles.more} href={item.href}>Ver o case</Link> : null}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={styles.featureCopy}>
                        <div className={styles.tag}>{item.tag}</div>
                        <h3>{item.title}</h3>
                        <p>{item.text}</p>
                        {item.href ? <Link className={styles.more} href={item.href}>Ver o case</Link> : null}
                      </div>
                      <div className={styles.visual}>
                        <Image className={`${styles.shot} ${styles.shotMain}`} src={item.main.src} alt={item.main.alt} width={item.main.width} height={item.main.height} sizes="(max-width: 980px) 92vw, 520px" />
                        {item.sub ? (
                          <Image className={`${styles.shot} ${styles.shotSub}`} src={item.sub.src} alt={item.sub.alt} width={item.sub.width} height={item.sub.height} sizes="(max-width: 980px) 62vw, 340px" />
                        ) : null}
                      </div>
                    </>
                  )}
                </article>
              ))}
            </div>

            <div className={styles.minis}>
              {minis.map((item) => (
                <article key={item.id} className={`gtx-live ${styles.mini}`}>
                  <div className={`${styles.logoBox}${item.dark ? ` ${styles.logoDark}` : ''}`}>
                    <Image src={item.logo.src} alt={item.logo.alt} width={item.logo.width} height={item.logo.height} sizes="200px" />
                  </div>
                  <small className={styles.tag}>{item.tag}</small>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  {item.href ? <Link className={styles.more} href={item.href}>Ver o case</Link> : null}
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
