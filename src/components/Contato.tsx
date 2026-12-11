import { gerarLinkWhatsApp } from '../data/pecas';
import type { EmpresaInfo } from '../data/pecas';
import { WhatsAppIcon } from './WhatsAppIcon';
import './Contato.css';

interface ContatoProps {
  empresa: EmpresaInfo;
}

const ANO_ATUAL = new Date().getFullYear();

function extrairEmailParaLink(email: string): string | null {
  if (email.toLowerCase().includes('a definir')) {
    return null;
  }
  const match = email.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  return match ? match[0] : null;
}

export function Contato({ empresa }: ContatoProps) {
  const whatsappUrl = gerarLinkWhatsApp(
    empresa.whatsappNumero,
    empresa.whatsappMensagem,
  );
  const emailValido = extrairEmailParaLink(empresa.email);
  const emailHref = emailValido ? `mailto:${emailValido}` : null;

  return (
    <footer id="contato" className="site-footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-chamada">
            <span className="footer-eyebrow">Atendimento &amp; Orçamentos</span>
            <h2 className="footer-titulo">
              Especificações, amostras e projetos <em>sob medida.</em>
            </h2>
            <p className="footer-descricao">
              Envie as medidas aproximadas da área ou o nome da peça escolhida
              para consultar disponibilidade e orçamento direto com a equipe.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-whatsapp-btn"
            >
              <WhatsAppIcon className="footer-whatsapp-icone" />
              <span>Chamar no WhatsApp</span>
            </a>
          </div>

          <div className="footer-canais" aria-label="Informações de contato">
            <a
              href={empresa.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-canal-linha"
            >
              <span className="footer-canal-rotulo">Instagram</span>
              <span className="footer-canal-valor">{empresa.instagramHandle}</span>
            </a>

            {emailHref ? (
              <a href={emailHref} className="footer-canal-linha">
                <span className="footer-canal-rotulo">E-mail</span>
                <span className="footer-canal-valor">{empresa.email}</span>
              </a>
            ) : (
              <div className="footer-canal-linha">
                <span className="footer-canal-rotulo">E-mail</span>
                <span className="footer-canal-valor">{empresa.email}</span>
              </div>
            )}

            <div className="footer-canal-linha">
              <span className="footer-canal-rotulo">Cidade</span>
              <span className="footer-canal-valor">{empresa.cidade}</span>
            </div>
          </div>
        </div>

        <div className="footer-colofao">
          <span>
            © {ANO_ATUAL} {empresa.nome}
          </span>
          <span>Catálogo Arquitetônico</span>
        </div>
      </div>
    </footer>
  );
}
