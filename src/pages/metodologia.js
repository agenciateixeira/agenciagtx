import Layout from '../components/site/Layout';
import { HomeMethod, HomeCta } from '../components/gtx/Home';

export default function Metodologia() {
  return (
    <Layout
      variant="gtx"
      title="Metodologia | GTX"
      description="Sem contrato longo no escuro. A GTX começa pelo diagnóstico de receita de 30 minutos."
      crumbs={[{ href: '/', label: 'Início' }, { href: '/metodologia', label: 'Metodologia' }]}
    >
      <section className="gtx-night gtx-page-hero">
        <div className="gtx-wrap">
          <div className="gtx-eyebrow">Metodologia</div>
          <h1>Sem contrato longo no escuro. Começamos pelo diagnóstico.</h1>
          <p className="gtx-lead">Antes de propor escopo ou investimento, entendemos onde a receita está travada ou vazando.</p>
        </div>
      </section>
      <HomeMethod compact />
      <HomeCta />
    </Layout>
  );
}
