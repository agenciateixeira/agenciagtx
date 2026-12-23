import Layout from '../components/site/Layout';
import { HomePillars, HomeCta } from '../components/gtx/Home';

export default function Solucoes() {
  return (
    <Layout
      variant="gtx"
      title="Soluções | GTX"
      description="Três frentes da GTX: aquisição e performance, RevOps e dados, engenharia e sistemas. Diagnóstico de 30 minutos, sem contrato."
      crumbs={[{ href: '/', label: 'Início' }, { href: '/solucoes', label: 'Soluções' }]}
    >
      <section className="gtx-night gtx-page-hero">
        <div className="gtx-wrap">
          <div className="gtx-eyebrow">Soluções</div>
          <h1>Três frentes independentes na contratação, integradas na execução.</h1>
          <p className="gtx-lead">Você pode começar pelo gargalo mais urgente e evoluir para a arquitetura completa conforme a operação ganha tração.</p>
        </div>
      </section>
      <HomePillars compact />
      <HomeCta />
    </Layout>
  );
}
