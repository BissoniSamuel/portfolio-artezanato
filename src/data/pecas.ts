export interface EspecificacaoTecnica {
  rotulo: string;
  valor: string;
}

export interface Peca {
  id: string;
  nome: string;
  categoria?: string;
  descricao: string;
  fotos: string[];
  fichaTecnica: EspecificacaoTecnica[];
}

export interface EmpresaInfo {
  nome: string;
  slogan: string;
  logoUrl: string;
  whatsappNumero: string; // Somente dígitos com DDI + DDD (ex: 5511999999999)
  whatsappMensagem: string;
  instagramHandle: string;
  instagramUrl: string;
  email: string;
  cidade: string;
}

/**
 * Dados da empresa — substitua os campos marcados com "A definir".
 */
export const EMPRESA: EmpresaInfo = {
  nome: 'ArteZanato',
  slogan: 'Revestimentos 3D em gesso e cimento',
  logoUrl: '/logo.png',
  whatsappNumero: '5535984745864',
  whatsappMensagem:
    'Olá! Vi o catálogo de revestimentos 3D da ArteZanato e gostaria de solicitar um orçamento.',
  instagramHandle: '@ArteZanato3D',
  instagramUrl: 'https://www.instagram.com/artezanato3d',
  email: 'A definir',
  cidade: 'Rua Jacinto Moreira Basques, 80, Sete de Outubro · CEP 37005-062 · Varginha-MG',
};

/**
 * Catálogo de peças — para adicionar uma nova peça, inclua um novo objeto neste array.
 * Coloque as fotos em public/pecas/<id-da-peca>/1.jpg, 2.jpg, ...
 */
export const PECAS: Peca[] = [
  {
    id: 'floral',
    nome: 'Revestimento 3D Floral',
    categoria: 'Revestimento 3D · Gesso ou Cimento',
    descricao:
      'Revestimento 3D com desenho orgânico contínuo, produzido em gesso leve e liso para áreas internas ou em cimento (CPV) para maior resistência e durabilidade inclusive em áreas externas. Aceita pintura profissional para acabamento final.',
    fotos: [
      '/pecas/floral/imagem-floral.jpg',
      '/pecas/floral/imagem-floral-2.jpg',
      '/pecas/floral/imagem-floral-3.jpg',
      '/pecas/floral/imagem-floral-4.jpg',
    ],
    fichaTecnica: [
      { rotulo: 'Material', valor: 'Gesso ou cimento (CPV)' },
      { rotulo: 'Código (Gesso)', valor: '3311' },
      { rotulo: 'Código (Cimento)', valor: '3312' },
      { rotulo: 'Dimensional', valor: '39 × 39 cm · espessura de 2,6 cm no ponto mais alto' },
      { rotulo: 'Rendimento', valor: '6,6 peças/m²' },
      { rotulo: 'Cor in natura', valor: 'Branco em gesso · Cinza em cimento' },
      { rotulo: 'Acabamento', valor: 'Aceita pintura profissional' },
      {
        rotulo: 'Observação artesanal',
        valor: 'Dimensional e planicidade podem variar por ser artesanal',
      },
    ],
  },
  {
    id: 'trapezio',
    nome: 'Revestimento 3D Trapézio',
    categoria: 'Revestimento 3D · Gesso ou Cimento',
    descricao:
      'Peça geométrica tridimensional com múltiplas possibilidades de paginação vertical, horizontal e composições alternadas. Versão em gesso leve e lisa sem furos para interiores, e versão em cimento (CPV) indicada para fachadas, muros, piscinas, banheiros e áreas externas.',
    fotos: [
      '/pecas/trapezio/imagem-trapezio.jpg',
      '/pecas/trapezio/imagem-trapezio-2.jpg',
      '/pecas/trapezio/imagem-trapezio-3.jpg',
      '/pecas/trapezio/imagem-trapezio-4.jpg',
      '/pecas/trapezio/imagem-trapezio-5.webp',
    ],
    fichaTecnica: [
      { rotulo: 'Material', valor: 'Gesso ou cimento (CPV)' },
      { rotulo: 'Código (Gesso)', valor: '3309' },
      { rotulo: 'Código (Cimento)', valor: '3310' },
      { rotulo: 'Dimensional', valor: '58 × 25 cm · espessura de 5 cm no ponto mais alto' },
      { rotulo: 'Rendimento', valor: '9,5 peças/m²' },
      { rotulo: 'Cor in natura', valor: 'Branco em gesso · Cinza em cimento' },
      {
        rotulo: 'Acabamento e pintura',
        valor: 'Aceita resinas e tintas à base de água ou solvente',
      },
      {
        rotulo: 'Observação artesanal',
        valor: 'Dimensional e planicidade podem variar por ser artesanal',
      },
    ],
  },
  {
    id: 'bloquete',
    nome: 'Bloquete / Piso Intertravado',
    categoria: 'Pavimentação (A definir)',
    descricao:
      'Bloco de concreto pré-moldado para pavimentação intertravada de calçadas, garagens, pátios e caminhos externos. Oferece alta durabilidade, escoamento eficiente de água e assentamento versátil (descrição a definir).',
    fotos: [
      '/pecas/bloquete/1.jpg',
      '/pecas/bloquete/2.webp',
      '/pecas/bloquete/3.jfif',
    ],
    fichaTecnica: [
      { rotulo: 'Dimensões', valor: '20 × 10 cm (A definir)' },
      { rotulo: 'Espessura', valor: '6 cm / 8 cm (A definir)' },
      { rotulo: 'Rendimento', valor: '50 peças/m² (A definir)' },
      { rotulo: 'Material', valor: 'Concreto vibroprensado (A definir)' },
      { rotulo: 'Resistência (MPa)', valor: 'A definir' },
      { rotulo: 'Uso indicado', valor: 'Calçadas, garagens e áreas externas (A definir)' },
    ],
  },
];

/**
 * Monta a URL oficial wa.me com mensagem pré-preenchida.
 */
export function gerarLinkWhatsApp(numero: string, mensagem: string): string {
  const apenasDigitos = numero.replace(/\D/g, '');
  return `https://wa.me/${apenasDigitos}?text=${encodeURIComponent(mensagem)}`;
}

/**
 * Resolve caminhos da pasta public considerando o base path configurado no Vite.
 */
export function resolverAssetPublico(caminho: string): string {
  if (
    caminho.startsWith('http://') ||
    caminho.startsWith('https://') ||
    caminho.startsWith('data:')
  ) {
    return caminho;
  }
  const base = import.meta.env.BASE_URL;
  if (base !== '/' && caminho.startsWith(base)) {
    return caminho;
  }
  return `${base}${caminho.replace(/^\/+/, '')}`;
}
