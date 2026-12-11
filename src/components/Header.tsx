import { useState } from 'react';
import { resolverAssetPublico } from '../data/pecas';
import type { EmpresaInfo } from '../data/pecas';
import './Header.css';

interface HeaderProps {
  empresa: EmpresaInfo;
  totalPecas: number;
}

export function Header({ empresa, totalPecas }: HeaderProps) {
  const [logoComErro, setLogoComErro] = useState(false);
  const contagemFormatada = String(totalPecas).padStart(2, '0');

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#topo" className="header-brand" aria-label={empresa.nome}>
          {!logoComErro ? (
            <img
              src={resolverAssetPublico(empresa.logoUrl)}
              alt={`Logomarca ${empresa.nome}`}
              className="header-logo-img"
              onError={() => setLogoComErro(true)}
            />
          ) : (
            <span className="header-nome-fallback">{empresa.nome}</span>
          )}

          <span className="header-divisor" aria-hidden="true" />

          <span className="header-identidade">
            <span className="header-nome">{empresa.nome}</span>
            <span className="header-slogan">{empresa.slogan}</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Navegação principal">
          <a href="#catalogo" className="header-nav-link">
            Coleção ({contagemFormatada})
          </a>
          <a href="#contato" className="header-nav-link">
            Contato
          </a>
        </nav>
      </div>
    </header>
  );
}
