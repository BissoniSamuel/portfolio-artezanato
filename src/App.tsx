import { useEffect, useState } from 'react';
import { Contato } from './components/Contato';
import { Header } from './components/Header';
import { PecaCard } from './components/PecaCard';
import {
  EMPRESA,
  PECAS,
  gerarLinkWhatsApp,
  resolverAssetPublico,
} from './data/pecas';
import './App.css';

export function App() {
  const [usarFotoReserva, setUsarFotoReserva] = useState(false);

  useEffect(() => {
    document.title = `${EMPRESA.nome} — Catálogo Arquitetônico`;
  }, []);

  const pecaPrincipal = PECAS[0];
  const pecaReserva = PECAS.find((p) => p.id === 'pavers-tijolinho');
  const pecaDestaque =
    usarFotoReserva && pecaReserva ? pecaReserva : pecaPrincipal;
  const fotoHero =
    pecaDestaque?.fotos[0] ??
    '/pecas/pavers-tijolinho/imagem-pavers-tijolinho.jpg';
  const whatsappGeralUrl = gerarLinkWhatsApp(
    EMPRESA.whatsappNumero,
    EMPRESA.whatsappMensagem,
  );

  return (
    <div id="topo" className="pagina-editorial">
      <Header empresa={EMPRESA} totalPecas={PECAS.length} />

      <main className="editorial-main">
        {/* Abertura editorial de marca */}
        <section className="hero-editorial" aria-label="Apresentação da marca">
          <div className="container hero-grid">
            <div className="hero-topo">
              <span className="hero-eyebrow">
                Catálogo Arquitetônico · {EMPRESA.nome}
              </span>

              <h1 className="hero-titulo">
                Matéria mineral em <em>forma e ritmo.</em>
              </h1>

              <p className="hero-subtitulo">{EMPRESA.slogan}</p>
            </div>

            <div className="hero-base">
              <div className="hero-acoes">
                <a href="#catalogo" className="hero-link-primario">
                  Explorar coleção
                </a>
                <a
                  href={whatsappGeralUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-link-secundario"
                >
                  Atendimento via WhatsApp
                </a>
              </div>

              <div className="hero-rodape-info">
                <div className="hero-info-bloco">
                  <span className="hero-info-rotulo">Localização</span>
                  <span className="hero-info-valor">{EMPRESA.cidade}</span>
                </div>
                <div className="hero-info-bloco">
                  <span className="hero-info-rotulo">Catálogo</span>
                  <span className="hero-info-valor">
                    {String(PECAS.length).padStart(2, '0')}{' '}
                    {PECAS.length === 1 ? 'peça catalogada' : 'peças catalogadas'}
                  </span>
                </div>
              </div>
            </div>

            <figure className="hero-midia">
              <div className="hero-moldura">
                <img
                  src={resolverAssetPublico(fotoHero)}
                  alt={
                    pecaDestaque
                      ? `${pecaDestaque.nome} — Fotografia em destaque ${EMPRESA.nome}`
                      : `Fotografia em destaque ${EMPRESA.nome}`
                  }
                  className="hero-foto"
                  onError={() => {
                    if (
                      !usarFotoReserva &&
                      pecaReserva &&
                      fotoHero !== pecaReserva.fotos[0]
                    ) {
                      setUsarFotoReserva(true);
                    }
                  }}
                />
              </div>
              <figcaption className="hero-legenda">
                <span>Prancha 00 · Destaque</span>
                <span>{pecaDestaque?.nome ?? EMPRESA.nome}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Faixa de transição e sumário da coleção */}
        <section id="catalogo" className="colecao-intro" aria-labelledby="titulo-colecao">
          <div className="container colecao-intro-grid">
            <div className="colecao-intro-coluna">
              <span className="colecao-eyebrow">Índice do Catálogo</span>
              <h2 id="titulo-colecao" className="colecao-titulo">
                Peças desenvolvidas para dialogar com luz, textura e permanência.
              </h2>
            </div>

            <nav className="colecao-sumario" aria-label="Índice das peças">
              {PECAS.map((peca, indice) => (
                <a
                  key={peca.id}
                  href={`#peca-${peca.id}`}
                  className="colecao-sumario-item"
                >
                  <span className="colecao-sumario-num">
                    {String(indice + 1).padStart(2, '0')}
                  </span>
                  <span className="colecao-sumario-nome">{peca.nome}</span>
                  <span className="colecao-sumario-seta" aria-hidden="true">
                    ↓
                  </span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Páginas editoriais individuais por produto */}
        <div className="pecas-lista">
          {PECAS.map((peca, indice) => (
            <PecaCard
              key={peca.id}
              peca={peca}
              indice={indice}
              empresa={EMPRESA}
            />
          ))}
        </div>
      </main>

      <Contato empresa={EMPRESA} />
    </div>
  );
}

export default App;
