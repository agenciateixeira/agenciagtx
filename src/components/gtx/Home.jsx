import Image from 'next/image';
import Link from 'next/link';
import GtxButton from './GtxButton';
import { GTX_EMAIL, GTX_WHATSAPP_DISPLAY, GTX_WHATSAPP_HREF } from '../../lib/gtxContact';

function HeroDiagram() {
  return (
    <svg className="gtx-hero-svg" viewBox="0 0 440 470" width="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <marker id="gtxArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0L10 5L0 10z" fill="#C49F56" />
        </marker>
      </defs>
      <g fill="none" stroke="#C49F56" strokeWidth="1">
        <rect x="20" y="10" width="400" height="74" />
        <rect x="20" y="130" width="400" height="74" />
        <rect x="20" y="250" width="400" height="74" />
        <rect x="20" y="380" width="400" height="80" fill="rgba(196,159,86,.10)" />
        <path d="M220 84v46" markerEnd="url(#gtxArrow)" />
        <path d="M220 204v46" markerEnd="url(#gtxArrow)" />
        <path d="M220 324v56" markerEnd="url(#gtxArrow)" />
      </g>
      <g fontFamily="var(--font-plex), IBM Plex Mono, monospace" fontSize="11" fill="#C49F56" letterSpacing="2">
        <text x="42" y="36">01</text>
        <text x="42" y="156">02</text>
        <text x="42" y="276">03</text>
      </g>
      <g fill="#FFFFFF" fontSize="19" fontWeight="600" fontFamily="var(--font-fustat), Fustat, sans-serif">
        <text x="42" y="62">Aquisição & Performance</text>
        <text x="42" y="182">RevOps, Dados & Inteligência</text>
        <text x="42" y="302">Engenharia & Sistemas</text>
      </g>
      <text x="220" y="428" textAnchor="middle" fill="#C49F56" fontFamily="var(--font-lora), Lora, serif" fontStyle="italic" fontSize="28">
        Receita previsível
      </text>
    </svg>
  );
}

export function HomeHero() {
  return (
    <section className="gtx-hero gtx-night">
      <div className="gtx-wrap gtx-hero-grid">
        <div>
          <div className="gtx-eyebrow">Consultoria de Receita · RevOps · Dados · Performance</div>
          <h1>Transformamos aquisição, dados e sistemas em <em>receita previsível.</em></h1>
          <p className="gtx-lead">A maioria das empresas compra tráfego de um lado, software de outro e tenta fechar a conta na planilha. A GTX desenha e opera o motor inteiro, da campanha à margem real no caixa.</p>
          <p className="gtx-note">Atendimento remoto para empresas em todo o Brasil, desde 2017. Diagnóstico inicial de 30 minutos, direto com quem executa, sem contrato.</p>
          <div className="gtx-actions">
            <GtxButton href="/contato">Pedir diagnóstico de receita</GtxButton>
            <GtxButton href="/solucoes" variant="line-light">Conhecer os 3 pilares</GtxButton>
          </div>
        </div>
        <HeroDiagram />
      </div>
    </section>
  );
}

export function HomeFacts() {
  return (
    <section className="gtx-night gtx-facts-wrap">
      <div className="gtx-wrap">
        <div className="gtx-facts">
          <div>
            <b>Desde 2017</b>
            <span>Agência GTX em operação.</span>
          </div>
          <div>
            <b>Atendimento remoto no Brasil</b>
            <span>Empresas de todo o país.</span>
          </div>
          <div>
            <b>Diagnóstico de 30 minutos</b>
            <span>Sem contrato; se não couber, a conversa acaba ali.</span>
          </div>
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
          <div className="gtx-eyebrow">O ponto cego da operação</div>
          <h2>O problema raramente é falta de anúncio. Quase sempre é falta de arquitetura.</h2>
          <p className="gtx-lead gtx-muted">Escalar mídia sobre um funil sem atribuição, CRM desorganizado e processos manuais só acelera o desperdício.</p>
        </div>
        <div className="gtx-two">
          <p>Agências de tráfego costumam parar no clique. Consultorias de dados raramente entendem de aquisição e conversão na ponta. Casas de software entregam código sem compromisso com receita.</p>
          <p>A GTX existe exatamente nessa interseção: trazemos rigor de ciência de dados, governança contra vazamentos de receita e engenharia aplicada para fazer o investimento comercial render de verdade.</p>
        </div>
        <div className="gtx-grid3 gtx-probs">
          <div>
            <span className="gtx-mono">01</span>
            <p>Mídia sem leitura de margem: o painel de anúncios comemora ROAS enquanto o caixa aperta.</p>
          </div>
          <div>
            <span className="gtx-mono">02</span>
            <p>Dados fragmentados: CRM, loja, financeiro e atendimento não conversam entre si.</p>
          </div>
          <div>
            <span className="gtx-mono">03</span>
            <p>Vazamento silencioso: leads sem retorno, processos manuais repetitivos e falhas operacionais que corroem conversão.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePillars({ compact = false }) {
  return (
    <section className="gtx-paper" id="solucoes">
      <div className="gtx-wrap">
        {compact ? (
          <p className="gtx-muted gtx-extra gtx-compact-lead">Cada pilar responde a uma pergunta objetiva da diretoria: como trazer demanda qualificada, como enxergar e proteger a receita real, e como eliminar gargalos operacionais com engenharia.</p>
        ) : (
          <div className="gtx-sec-head">
            <div className="gtx-eyebrow">Como atuamos</div>
            <h2>Três frentes independentes na contratação, integradas na execução.</h2>
            <p className="gtx-lead gtx-muted">Você pode começar pelo gargalo mais urgente e evoluir para a arquitetura completa conforme a operação ganha tração.</p>
            <p className="gtx-muted gtx-extra">Cada pilar responde a uma pergunta objetiva da diretoria: como trazer demanda qualificada, como enxergar e proteger a receita real, e como eliminar gargalos operacionais com engenharia.</p>
          </div>
        )}
        <div className="gtx-grid3">
          <article className="gtx-card gtx-goldtop gtx-pillar" id="aquisicao">
            <span className="gtx-num">01</span>
            <h3>Aquisição & Performance</h3>
            <p>Gestão de mídia paga (Meta, Google e LinkedIn), e-commerce de alta conversão e funis orientados a margem, não a métricas de vaidade.</p>
            <Link className="gtx-more" href="/solucoes#aquisicao">Ver o pilar →</Link>
          </article>
          <article className="gtx-card gtx-goldtop gtx-pillar" id="revops">
            <span className="gtx-num">02</span>
            <h3>RevOps, Dados & Inteligência</h3>
            <p>Atribuição confiável, estruturação de CRM, dashboards executivos, ciência de dados aplicada e controles contra perdas e vazamentos de receita.</p>
            <Link className="gtx-more" href="/solucoes#revops">Ver o pilar →</Link>
          </article>
          <article className="gtx-card gtx-goldtop gtx-pillar" id="engenharia">
            <span className="gtx-num">03</span>
            <h3>Engenharia & Sistemas sob Medida</h3>
            <p>Integrações entre canais e ERPs, automações e agentes de IA no fluxo atual, lojas Shopify customizadas e aplicações web pensadas para vender e operar.</p>
            <Link className="gtx-more" href="/solucoes#engenharia">Ver o pilar →</Link>
          </article>
        </div>
        {compact ? null : (
          <div className="gtx-actions">
            <GtxButton href="/solucoes" variant="line-dark">Explorar as soluções em detalhe</GtxButton>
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
          <h2>Menos promessa, mais entrega verificável.</h2>
          <p className="gtx-lead gtx-muted">Projetos reais em e-commerce, performance e operação digital. Um número só entra na página quando a conta foi conferida.</p>
        </div>

        <article className="gtx-case">
          <div className="gtx-case-txt">
            <div className="gtx-mono gtx-tag">Case 01 · Shopify · E-commerce</div>
            <h3>Fine Tune on Minis</h3>
            <p className="gtx-muted">Loja Shopify customizada sob medida (&quot;Garagem Noturna&quot;), carrinho &quot;Pit Stop&quot;, páginas por variante e integrações de frete e avaliações.</p>
            <Link className="gtx-more" href="/cases/fine-tune-on-minis">Ver o case completo →</Link>
          </div>
          <div className="gtx-case-vis">
            <Image className="gtx-shot gtx-shot-main" src="/vitrine/ft-home-desktop-fold.jpg" alt="Home da loja Fine Tune on Minis" width={1920} height={1200} sizes="(max-width: 860px) 92vw, 520px" />
            <Image className="gtx-shot gtx-shot-sub" src="/vitrine/ft-pdp-desktop-fold.jpg" alt="Página de produto da Fine Tune on Minis" width={1920} height={1200} sizes="(max-width: 860px) 62vw, 340px" />
          </div>
        </article>

        <article className="gtx-case is-rev">
          <div className="gtx-case-vis is-fl">
            <Image className="gtx-shot gtx-shot-main" src="/vitrine/fl-d-fold.jpg" alt="Página de produto da Fluido e Pool" width={1440} height={900} sizes="(max-width: 860px) 86vw, 480px" />
            <Image className="gtx-shot gtx-shot-phone" src="/vitrine/fl-m-fold.jpg" alt="Fluido e Pool no celular" width={390} height={844} sizes="(max-width: 860px) 28vw, 140px" />
          </div>
          <div className="gtx-case-txt">
            <div className="gtx-mono gtx-tag">Case 02 · Shopify · Produto único</div>
            <h3>Fluido e Pool <em>(eiPool)</em></h3>
            <p className="gtx-muted">Loja de produto único em Liquid sob medida, desenhada para velocidade no celular e jornada contínua até o checkout.</p>
            <span className="gtx-mono gtx-status">Case detalhado em preparo</span>
          </div>
        </article>

        <div className="gtx-grid3 gtx-minis">
          <article className="gtx-card gtx-mini">
            <div className="gtx-logo-box">
              <Image src="/vitrine/logosneakers.png" alt="Sneaker Society" width={700} height={360} sizes="200px" />
            </div>
            <small className="gtx-mono">Performance & Receita</small>
            <h4>Sneaker Society</h4>
            <p className="gtx-muted">Gestão de tráfego pago sobre a mesma verba de anúncio, elevando o faturamento mensal de R$ 19 mil para mais de R$ 60 mil (relato de Leonardo Utida).</p>
            <Link className="gtx-more" href="/cases/sneaker-society">Ver o case completo →</Link>
          </article>
          <article className="gtx-card gtx-mini">
            <div className="gtx-logo-box">
              <Image src="/vitrine/logofl.png" alt="Frasco Life" width={600} height={199} sizes="200px" />
            </div>
            <small className="gtx-mono">Cliente GTX</small>
            <h4>Frasco Life</h4>
            <p className="gtx-muted">A operação industrial, nos canais digitais.</p>
          </article>
          <article className="gtx-card gtx-mini">
            <div className="gtx-logo-box is-dark">
              <Image src="/vitrine/logojsete.png" alt="Jsete" width={600} height={325} sizes="200px" />
            </div>
            <small className="gtx-mono">Cliente GTX</small>
            <h4>Jsete</h4>
            <p className="gtx-muted">Da loja física para a loja online.</p>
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
  return (
    <section className="gtx-paper" id="metodologia">
      <div className="gtx-wrap">
        {compact ? null : (
          <div className="gtx-sec-head">
            <div className="gtx-eyebrow">Metodologia</div>
            <h2>Sem contrato longo no escuro. Começamos pelo diagnóstico.</h2>
            <p className="gtx-lead gtx-muted">Antes de propor escopo ou investimento, entendemos onde a receita está travada ou vazando.</p>
          </div>
        )}
        <div className="gtx-grid4 gtx-steps">
          <div>
            <span className="gtx-num">01</span>
            <h4>Diagnóstico de Receita (30 min)</h4>
            <p className="gtx-muted">Conversa direta sobre aquisição, dados e operação. Se não fizer sentido atuar, dizemos não ali mesmo.</p>
          </div>
          <div>
            <span className="gtx-num">02</span>
            <h4>Arquitetura & Plano Curto</h4>
            <p className="gtx-muted">Mapa objetivo do que entra agora, do que fica para depois e do que não precisa ser construído.</p>
          </div>
          <div>
            <span className="gtx-num">03</span>
            <h4>Implementação no Fluxo Atual</h4>
            <p className="gtx-muted">Entregas em produção conectadas às ferramentas que o time já usa (CRM, loja, WhatsApp, ERP, mídia).</p>
          </div>
          <div>
            <span className="gtx-num">04</span>
            <h4>Governança & Otimização Contínua</h4>
            <p className="gtx-muted">Leitura executiva semanal, acompanhamento mensal e evolução guiada por dado real.</p>
          </div>
        </div>
        {compact ? null : (
          <div className="gtx-actions">
            <GtxButton href="/metodologia" variant="line-dark">Ver a metodologia completa</GtxButton>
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
        <h2>Diga onde a sua receita trava hoje.</h2>
        <p className="gtx-lead gtx-muted">30 minutos de diagnóstico, direto com o fundador, sem compromisso de contrato. Resposta em horário comercial.</p>
        <p className="gtx-muted gtx-cta-note">Atendimento remoto em todo o Brasil. Contato direto via formulário de diagnóstico, WhatsApp ({GTX_WHATSAPP_DISPLAY}) ou {GTX_EMAIL}.</p>
        <div className="gtx-actions">
          <GtxButton href="/contato">Agendar diagnóstico de 30 min</GtxButton>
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
