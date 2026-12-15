import { useEffect, useState } from 'react';
import { Contato } from './components/Contato';
import { Header } from './components/Header';
import { PecaCard } from './components/PecaCard';
import {
  EMPRESA,
  PECAS,
  agruparPecasPorTopico,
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
  const gruposTopicos = agruparPecasPorTopico(PECAS);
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

        {/* Faixa de transição e sumário da coleção por tópico */}
        <section id="catalogo" className="colecao-intro" aria-labelledby="titulo-colecao">
          <div className="container colecao-intro-grid">
            <div className="colecao-intro-coluna">
              <span className="colecao-eyebrow">Índice do Catálogo</span>
              <h2 id="titulo-colecao" className="colecao-titulo">
                Peças desenvolvidas para dialogar com luz, textura e permanência.
              </h2>

              <nav className="colecao-topicos-atalhos" aria-label="Tópicos do catálogo">
                {gruposTopicos.map((grupo) => (
                  <a
                    key={grupo.topico.id}
                    href={`#topico-${grupo.topico.id}`}
                    className="colecao-topico-atalho"
                  >
                    <span>{grupo.topico.titulo}</span>
                    <span className="colecao-topico-contagem">
                      {String(grupo.pecas.length).padStart(2, '0')}
                    </span>
                  </a>
                ))}
              </nav>
            </div>

            <nav className="colecao-sumario" aria-label="Índice das peças por tópico">
              {gruposTopicos.map((grupo, indiceTopico) => (
                <div key={grupo.topico.id} className="colecao-sumario-grupo">
                  <a
                    href={`#topico-${grupo.topico.id}`}
                    className="colecao-sumario-cabecalho"
                  >
                    <span className="colecao-sumario-topico-titulo">
                      {String(indiceTopico + 1).padStart(2, '0')} · {grupo.topico.titulo}
                    </span>
                    <span className="colecao-sumario-topico-qtd">
                      {String(grupo.pecas.length).padStart(2, '0')}{' '}
                      {grupo.pecas.length === 1 ? 'peça' : 'peças'}
                    </span>
                  </a>

                  {grupo.pecas.map((peca, indicePeca) => (
                    <a
                      key={peca.id}
                      href={`#peca-${peca.id}`}
                      className="colecao-sumario-item"
                    >
                      <span className="colecao-sumario-num">
                        {String(indicePeca + 1).padStart(2, '0')}
                      </span>
                      <span className="colecao-sumario-nome">{peca.nome}</span>
                      <span className="colecao-sumario-seta" aria-hidden="true">
                        ↓
                      </span>
                    </a>
                  ))}
                </div>
              ))}
            </nav>
          </div>
        </section>

        {/* Seções organizadas por tópico */}
        <div className="pecas-lista">
          {gruposTopicos.map((grupo, indiceTopico) => {
            const tituloTopicoId = `titulo-topico-${grupo.topico.id}`;
            return (
              <section
                key={grupo.topico.id}
                id={`topico-${grupo.topico.id}`}
                className="topico-secao"
                aria-labelledby={tituloTopicoId}
              >
                <header className="topico-cabecalho">
                  <div className="container topico-cabecalho-grid">
                    <div className="topico-cabecalho-principal">
                      <span className="topico-eyebrow">
                        Tópico {String(indiceTopico + 1).padStart(2, '0')} ·{' '}
                        {String(grupo.pecas.length).padStart(2, '0')}{' '}
                        {grupo.pecas.length === 1 ? 'peça' : 'peças'}
                      </span>
                      <h2 id={tituloTopicoId} className="topico-titulo">
                        {grupo.topico.titulo}
                      </h2>
                    </div>

                    {grupo.topico.subtitulo && (
                      <p className="topico-subtitulo">{grupo.topico.subtitulo}</p>
                    )}
                  </div>
                </header>

                {grupo.pecas.map((peca, indicePeca) => (
                  <PecaCard
                    key={peca.id}
                    peca={peca}
                    indice={indicePeca}
                    empresa={EMPRESA}
                  />
                ))}
              </section>
            );
          })}
        </div>
      </main>

      <Contato empresa={EMPRESA} />
    </div>
  );
}

export default App;
