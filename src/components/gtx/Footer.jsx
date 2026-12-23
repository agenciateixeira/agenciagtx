import Link from 'next/link';
import GtxLogo from './GtxLogo';
import { GTX_EMAIL, GTX_WHATSAPP_DISPLAY, GTX_WHATSAPP_HREF } from '../../lib/gtxContact';

export default function GtxFooter() {
  return (
    <footer className="gtx-footer">
      <div className="gtx-wrap">
        <div className="gtx-foot-grid">
          <div>
            <Link href="/" className="gtx-brand" aria-label="GTX, início">
              <GtxLogo />
            </Link>
            <p>Consultoria de Receita: aquisição orientada a margem, RevOps e dados, e engenharia sob medida.</p>
          </div>
          <div>
            <h5>Soluções</h5>
            <Link href="/solucoes#aquisicao">Aquisição & Performance</Link>
            <Link href="/solucoes#revops">RevOps, Dados & Inteligência</Link>
            <Link href="/solucoes#engenharia">Engenharia & Sistemas</Link>
          </div>
          <div>
            <h5>Empresa</h5>
            <Link href="/metodologia">Metodologia</Link>
            <Link href="/cases">Cases</Link>
            <Link href="/sobre">Sobre</Link>
            <Link href="/contato">Contato</Link>
          </div>
          <div>
            <h5>Contato</h5>
            <a href={`mailto:${GTX_EMAIL}`}>{GTX_EMAIL}</a>
            <a href={GTX_WHATSAPP_HREF}>WhatsApp {GTX_WHATSAPP_DISPLAY}</a>
            <Link href="/contato">Fale com a GTX</Link>
          </div>
        </div>
        <div className="gtx-legal">
          <span>© 2026 Agência GTX · GTX Gestão e Implementações Digitais</span>
          <nav aria-label="Rodapé">
            <Link href="/politica-de-privacidade">Privacidade</Link>
            <Link href="/termos">Termos</Link>
            <Link href="/carreiras">Carreiras</Link>
            <Link href="/login">Entrar</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
