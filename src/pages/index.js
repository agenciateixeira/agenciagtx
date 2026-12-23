import Layout from '../components/site/Layout';
import Home from '../components/gtx/Home';

export default function HomePage() {
  return (
    <Layout
      variant="gtx"
      title="GTX | Consultoria de Receita"
      description="A GTX transforma aquisição, dados e sistemas em receita previsível. Diagnóstico de 30 minutos, direto com quem executa, sem contrato."
      crumbs={[{ href: '/', label: 'Início' }]}
    >
      <Home />
    </Layout>
  );
}
