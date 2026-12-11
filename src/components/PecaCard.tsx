import { useState } from 'react';
import { gerarLinkWhatsApp, resolverAssetPublico } from '../data/pecas';
import type { EmpresaInfo, Peca } from '../data/pecas';
import { WhatsAppIcon } from './WhatsAppIcon';
import './PecaCard.css';

interface PecaCardProps {
  peca: Peca;
  indice: number;
  empresa: EmpresaInfo;
}

function escaparXml(texto: string): string {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function gerarPreviewFallback(
  pecaNome: string,
  fotoIndice: number,
  caminhoFoto: string,
): string {
  const angulos = ['Prancha Frontal', 'Detalhe de Material', 'Aplicação em Espaço'];
  const legenda = angulos[fotoIndice % angulos.length];
  const nomeSeguro = escaparXml(pecaNome);
  const caminhoSeguro = escaparXml(`public${caminhoFoto}`);
  const numeroFoto = String(fotoIndice + 1).padStart(2, '0');

  const padroes = [
    `<g stroke="#141413" stroke-opacity="0.16" fill="none">
      <line x1="90" y1="120" x2="710" y2="120" stroke-width="1" />
      <line x1="90" y1="200" x2="710" y2="200" stroke-width="1" />
      <line x1="90" y1="280" x2="710" y2="280" stroke-width="1" />
      <line x1="90" y1="360" x2="710" y2="360" stroke-width="1" />
      <rect x="190" y="150" width="420" height="180" fill="#ded6c8" fill-opacity="0.45" />
    </g>`,
    `<g stroke="#141413" stroke-opacity="0.18" fill="#ded6c8" fill-opacity="0.4">
      <polygon points="200,150 400,90 600,150 400,210" stroke-width="1" />
      <polygon points="200,260 400,200 600,260 400,320" stroke-width="1" />
    </g>`,
    `<g stroke="#141413" stroke-opacity="0.16" fill="none">
      <rect x="160" y="100" width="60" height="280" fill="#ded6c8" fill-opacity="0.4" />
      <rect x="260" y="100" width="60" height="280" />
      <rect x="360" y="100" width="60" height="280" fill="#ded6c8" fill-opacity="0.4" />
      <rect x="460" y="100" width="60" height="280" />
      <rect x="560" y="100" width="60" height="280" fill="#ded6c8" fill-opacity="0.4" />
    </g>`,
  ];

  const padraoSelecionado = padroes[fotoIndice % padroes.length];

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
    <rect width="800" height="600" fill="#eae4d8" />
    ${padraoSelecionado}
    <line x1="56" y1="452" x2="744" y2="452" stroke="#141413" stroke-opacity="0.2" stroke-width="1" />
    <text x="56" y="492" fill="#76726a" font-family="system-ui, sans-serif" font-size="14" letter-spacing="3">PRANCHA ${numeroFoto} · ${legenda.toUpperCase()}</text>
    <text x="56" y="532" fill="#141413" font-family="Georgia, serif" font-size="30">${nomeSeguro}</text>
    <text x="744" y="532" text-anchor="end" fill="#76726a" font-family="monospace" font-size="13">${caminhoSeguro}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function PecaCard({ peca, indice, empresa }: PecaCardProps) {
  const [fotoAtiva, setFotoAtiva] = useState(0);
  const [fotosComErro, setFotosComErro] = useState<Record<string, boolean>>({});
  const [fotosBaixaRes, setFotosBaixaRes] = useState<Record<string, boolean>>({});
  const [fotosRetrato, setFotosRetrato] = useState<Record<string, boolean>>({});

  const fotosValidas =
    peca.fotos.length > 0 ? peca.fotos : [`/pecas/${peca.id}/1.jpg`];
  const indiceSeguro = fotoAtiva < fotosValidas.length ? fotoAtiva : 0;
  const fotoAtualUrl = fotosValidas[indiceSeguro];

  const registrarErroFoto = (url: string) => {
    setFotosComErro((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
  };

  const verificarDimensoes = (
    url: string,
    larguraNatural: number,
    alturaNatural: number,
  ) => {
    if (larguraNatural > 0 && larguraNatural < 420) {
      setFotosBaixaRes((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
    } else if (larguraNatural >= 420 && alturaNatural > larguraNatural) {
      setFotosRetrato((prev) => (prev[url] ? prev : { ...prev, [url]: true }));
    }
  };

  const obterSrcExibicao = (url: string, idx: number): string => {
    if (fotosComErro[url]) {
      return gerarPreviewFallback(peca.nome, idx, url);
    }
    return resolverAssetPublico(url);
  };

  const numeroPeca = String(indice + 1).padStart(2, '0');
  const tituloId = `titulo-${peca.id}`;
  const mensagemOrcamento = `Olá! Gostaria de solicitar um orçamento para a peça "${peca.nome}".`;
  const urlWhatsAppPeca = gerarLinkWhatsApp(
    empresa.whatsappNumero,
    mensagemOrcamento,
  );
  const usarFallback = Boolean(fotosComErro[fotoAtualUrl]);
  const usarPassePartout = Boolean(
    fotosBaixaRes[fotoAtualUrl] && !usarFallback,
  );
  const usarRetrato = Boolean(fotosRetrato[fotoAtualUrl] && !usarFallback);
  const molduraClasse = `peca-foto-moldura${usarFallback ? ' is-fallback' : ''}${usarPassePartout ? ' is-passe-partout' : ''}${usarRetrato ? ' is-retrato' : ''}`;
  const alternada = indice % 2 === 1;

  return (
    <article
      id={`peca-${peca.id}`}
      className={`peca-pagina${alternada ? ' peca-pagina--alternada' : ''}`}
      aria-labelledby={tituloId}
    >
      <div className="container peca-layout">
        <header className="peca-cabecalho">
          <div className="peca-meta">
            <span className="peca-numero">{numeroPeca}</span>
            {peca.categoria && (
              <>
                <span className="peca-meta-sep" aria-hidden="true">
                  /
                </span>
                <span className="peca-categoria">{peca.categoria}</span>
              </>
            )}
          </div>

          <h2 id={tituloId} className="peca-titulo">
            {peca.nome}
          </h2>
        </header>

        <div className="peca-galeria">
          <figure className="peca-prancha">
            <div className={molduraClasse}>
              <img
                key={`${peca.id}-${indiceSeguro}-${fotosComErro[fotoAtualUrl] ? 'fb' : 'real'}`}
                src={obterSrcExibicao(fotoAtualUrl, indiceSeguro)}
                alt={`${peca.nome} — Prancha ${indiceSeguro + 1} de ${fotosValidas.length}`}
                className="peca-foto-principal"
                onLoad={(e) =>
                  verificarDimensoes(
                    fotoAtualUrl,
                    e.currentTarget.naturalWidth,
                    e.currentTarget.naturalHeight,
                  )
                }
                onError={() => registrarErroFoto(fotoAtualUrl)}
              />
            </div>

            <figcaption className="peca-prancha-legenda">
              <span>
                Prancha {String(indiceSeguro + 1).padStart(2, '0')} /{' '}
                {String(fotosValidas.length).padStart(2, '0')}
              </span>
              <span>{peca.nome}</span>
            </figcaption>
          </figure>

          {fotosValidas.length > 1 && (
            <div
              className="peca-miniaturas"
              role="group"
              aria-label={`Galeria de imagens de ${peca.nome}`}
            >
              {fotosValidas.map((url, idx) => {
                const ativa = idx === indiceSeguro;
                return (
                  <button
                    key={`${url}-${idx}`}
                    type="button"
                    className={`peca-miniatura${ativa ? ' is-ativa' : ''}`}
                    onClick={() => setFotoAtiva(idx)}
                    aria-pressed={ativa}
                    aria-label={`Ver foto ${idx + 1} de ${peca.nome}`}
                  >
                    <img
                      src={obterSrcExibicao(url, idx)}
                      alt=""
                      className="peca-miniatura-img"
                      loading="lazy"
                      onError={() => registrarErroFoto(url)}
                    />
                    <span className="peca-miniatura-num" aria-hidden="true">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="peca-detalhes">
          <p className="peca-descricao">{peca.descricao}</p>

          <section className="peca-ficha-bloco" aria-label={`Ficha técnica de ${peca.nome}`}>
            <h3 className="peca-ficha-titulo">Ficha Técnica</h3>
            <dl className="peca-ficha-lista">
              {peca.fichaTecnica.map((item) => (
                <div key={item.rotulo} className="peca-ficha-item">
                  <dt className="peca-ficha-rotulo">{item.rotulo}</dt>
                  <dd className="peca-ficha-valor">{item.valor}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="peca-contato-bloco">
            <a
              href={urlWhatsAppPeca}
              target="_blank"
              rel="noopener noreferrer"
              className="peca-btn-whatsapp"
            >
              <WhatsAppIcon className="peca-btn-icone" />
              <span>Solicitar orçamento desta peça</span>
            </a>

            <div className="peca-contato-notas">
              <span>{empresa.cidade}</span>
              <span aria-hidden="true">·</span>
              <a href="#contato" className="peca-contato-link">
                Demais canais de contato
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
