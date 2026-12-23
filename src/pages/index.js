import Layout from '../components/site/Layout';
import Home from '../components/gtx/Home';

export default function HomePage() {
  return (
    <Layout
      variant="gtx"
      title="GTX | RevOps, Dados e Performance"
      description="A GTX une RevOps, dados e performance para crescimento previsível. Diagnóstico de 30 minutos, sem contrato."
      crumbs={[{ href: '/', label: 'Início' }]}
    >
      <Home />
    </Layout>
  );
}
