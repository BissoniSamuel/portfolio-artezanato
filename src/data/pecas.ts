export interface EspecificacaoTecnica {
  rotulo: string;
  valor: string;
}

export interface TopicoCatalogo {
  id: string;
  titulo: string;
  subtitulo: string;
}

export interface GrupoTopico {
  topico: TopicoCatalogo;
  pecas: Peca[];
}

export interface AjusteFoto {
  position?: string;
  scale?: number;
  origin?: string;
  fit?: 'cover' | 'contain';
}

export interface Peca {
  id: string;
  topico: string;
  nome: string;
  categoria?: string;
  descricao: string;
  fotos: string[];
  ajusteFotosPadrao?: AjusteFoto;
  focoFotos?: Record<string, string | AjusteFoto>;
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
 * Tópicos do catálogo — apenas tópicos com peças cadastradas em PECAS são exibidos.
 * Para exibir Cobogó, basta adicionar uma peça com topico: 'cobogo' em PECAS.
 */
export const TOPICOS: TopicoCatalogo[] = [
  {
    id: 'revestimento-3d',
    titulo: 'Revestimento 3D',
    subtitulo: 'Painéis arquitetônicos em relevo produzidos em gesso ou cimento CPV.',
  },
  {
    id: 'ladrilho',
    titulo: 'Ladrilhos & Pavers',
    subtitulo: 'Peças cimentícias intertravadas para pisos, calçadas e áreas externas.',
  },
  {
    id: 'cobogo',
    titulo: 'Cobogó',
    subtitulo: 'Elementos vazados para ventilação, luz natural e divisórias arquitetônicas.',
  },
];

/**
 * Catálogo de peças — para adicionar uma nova peça, inclua um novo objeto neste array.
 * Coloque as fotos em public/pecas/<id-da-peca>/1.jpg, 2.jpg, ...
 */
export const PECAS: Peca[] = [
  {
    id: 'floral',
    topico: 'revestimento-3d',
    nome: 'Revestimento 3D Floral',
    categoria: 'Revestimento 3D · Gesso ou Cimento',
    descricao:
      'Revestimento 3D com desenho orgânico contínuo, produzido em gesso leve e liso para áreas internas ou em cimento (CPV) para maior resistência e durabilidade inclusive em áreas externas. Aceita pintura profissional para acabamento final.',
    fotos: [
      '/pecas/floral/floral.jpg',
      '/pecas/floral/floral-2.jpg',
      '/pecas/floral/floral-3.jpg',
      '/pecas/floral/floral-4.jpg',
      '/pecas/floral/floral-5.jpg',
    ],
    ajusteFotosPadrao: { fit: 'contain' },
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
    topico: 'revestimento-3d',
    nome: 'Revestimento 3D Trapézio',
    categoria: 'Revestimento 3D · Gesso ou Cimento',
    descricao:
      'Peça geométrica tridimensional com múltiplas possibilidades de paginação vertical, horizontal e composições alternadas. Versão em gesso leve e lisa sem furos para interiores, e versão em cimento (CPV) indicada para fachadas, muros, piscinas, banheiros e áreas externas.',
    fotos: [
      '/pecas/trapezio/trapezio.jpg',
      '/pecas/trapezio/trapezio-2.jpg',
      '/pecas/trapezio/trapezio-3.jpg',
      '/pecas/trapezio/trapezio-4.webp',
      '/pecas/trapezio/trapezio-5.png',
      '/pecas/trapezio/trapezio-6.jpeg',
      '/pecas/trapezio/trapezio-7.jpg',
      '/pecas/trapezio/trapezio-8.jpg',
      '/pecas/trapezio/trapezio-9.webp',
      '/pecas/trapezio/trapezio-10.jpg',
      '/pecas/trapezio/trapezio-11.jpeg',
      '/pecas/trapezio/trapezio-12.jpeg',
      '/pecas/trapezio/trapezio-video.mp4',
    ],
    ajusteFotosPadrao: { fit: 'contain' },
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
    id: 'origami-master',
    topico: 'revestimento-3d',
    nome: 'Revestimento 3D Origami Master',
    categoria: 'Revestimento 3D · Gesso ou Cimento',
    descricao:
      'Revestimento 3D de geometria facetada em alto relevo, ideal para adicionar textura, profundidade e efeito visual dinâmico a paredes internas e fachadas. Produzido em gesso leve e versátil para ambientes internos ou em cimento para maior resistência e durabilidade inclusive em áreas externas, aceitando pintura profissional para o acabamento final.',
    fotos: [
      '/pecas/origami-master/origami-master.png',
      '/pecas/origami-master/origami-master-2.jpg',
      '/pecas/origami-master/origami-master-3.jpg',
      '/pecas/origami-master/origami-master-4.jpg',
      '/pecas/origami-master/origami-master-5.jpg',
      '/pecas/origami-master/origami-master-6.jpg',
      '/pecas/origami-master/origami-master-7.jpg',
      '/pecas/origami-master/origami-master-8.jpg',
      '/pecas/origami-master/origami-master-9.jpg',
      '/pecas/origami-master/origami-master-10.jpg',
      '/pecas/origami-master/origami-master-11.jpg',
      '/pecas/origami-master/origami-master-12.jpeg',
      '/pecas/origami-master/origami-master-video.mp4',
    ],
    ajusteFotosPadrao: { fit: 'contain' },
    fichaTecnica: [
      { rotulo: 'Material', valor: 'Gesso ou cimento' },
      { rotulo: 'Código (Gesso)', valor: '3301' },
      { rotulo: 'Código (Cimento)', valor: '3302' },
      { rotulo: 'Dimensional', valor: '80 × 20 cm · espessura de 9 cm no ponto mais alto' },
      { rotulo: 'Rendimento', valor: '8 peças/m²' },
      { rotulo: 'Cor in natura', valor: 'Branco em gesso · Cinza em cimento' },
      { rotulo: 'Acabamento', valor: 'Aceita pintura profissional' },
      {
        rotulo: 'Observação artesanal',
        valor: 'Dimensional e planicidade podem variar por ser artesanal',
      },
    ],
  },
  {
    id: 'cullinas',
    topico: 'revestimento-3d',
    nome: 'Revestimento 3D Cullinas',
    categoria: 'Revestimento 3D · Gesso ou Cimento',
    descricao:
      'Revestimento 3D de geometria facetada simétrica em formato amplo de 50 × 50 cm, ideal para adicionar textura, profundidade e jogo de luz e sombra em paredes internas e fachadas. Produzido em gesso leve e versátil para interiores ou em cimento para maior resistência e durabilidade inclusive em áreas externas, aceitando pintura profissional para o acabamento final.',
    fotos: [
      '/pecas/cullinas/cullinas.jpg',
      '/pecas/cullinas/cullinas-2.jpg',
      '/pecas/cullinas/cullinas-3.jpg',
      '/pecas/cullinas/cullinas-4.jpg',
      '/pecas/cullinas/cullinas-5.jpg',
      '/pecas/cullinas/cullinas-6.jpg',
      '/pecas/cullinas/cullinas-7.jpg',
      '/pecas/cullinas/cullinas-8.jpeg',
      '/pecas/cullinas/cullinas-9.jpg',
      '/pecas/cullinas/cullinas-10.jpg',
      '/pecas/cullinas/cullinas-11.jpg',
      '/pecas/cullinas/cullinas-12.jpeg',
      '/pecas/cullinas/cullinas-video.mp4',
    ],
    ajusteFotosPadrao: { fit: 'contain' },
    fichaTecnica: [
      { rotulo: 'Material', valor: 'Gesso ou cimento' },
      { rotulo: 'Código (Gesso)', valor: '3303' },
      { rotulo: 'Código (Cimento)', valor: '3304' },
      { rotulo: 'Dimensional', valor: '50 × 50 cm · espessura de 4 cm no ponto mais alto' },
      { rotulo: 'Rendimento', valor: '4 peças/m²' },
      { rotulo: 'Cor in natura', valor: 'Branco em gesso · Cinza em cimento' },
      { rotulo: 'Acabamento', valor: 'Aceita pintura profissional' },
      {
        rotulo: 'Observação artesanal',
        valor: 'Dimensional e planicidade podem variar por ser artesanal',
      },
    ],
  },
  {
    id: 'scaleno-master',
    topico: 'revestimento-3d',
    nome: 'Revestimento 3D Scaleno Master',
    categoria: 'Revestimento 3D · Gesso',
    descricao:
      'Revestimento 3D em gesso de grande formato (100 × 50 cm) com geometria angular facetada que cria planos contemporâneos de luz e sombra com alto rendimento por metro quadrado.',
    fotos: [
      '/pecas/scaleno-master/scaleno-master.jpg',
      '/pecas/scaleno-master/scaleno-master-2.jpg',
      '/pecas/scaleno-master/scaleno-master-3.jpg',
      '/pecas/scaleno-master/scaleno-master-4.jpg',
      '/pecas/scaleno-master/scaleno-master-5.jpg',
      '/pecas/scaleno-master/scaleno-master-7.jpg',
      '/pecas/scaleno-master/scaleno-master-8.jpg',
      '/pecas/scaleno-master/scaleno-master-9.webp',
      '/pecas/scaleno-master/scaleno-master-11.jpg',
      '/pecas/scaleno-master/scaleno-master-12.jpg',
      '/pecas/scaleno-master/scaleno-master-13.jpg',
      '/pecas/scaleno-master/scaleno-master-14.jpg',
      '/pecas/scaleno-master/scaleno-master-15.jpg',
    ],
    ajusteFotosPadrao: { fit: 'contain' },
    fichaTecnica: [
      { rotulo: 'Material', valor: 'Gesso' },
      { rotulo: 'Código (Gesso)', valor: '3327' },
      { rotulo: 'Dimensional', valor: '100 × 50 cm · espessura de 4 cm no ponto mais alto' },
      { rotulo: 'Rendimento', valor: '2 peças/m²' },
      { rotulo: 'Cor in natura', valor: 'Branco em gesso' },
      {
        rotulo: 'Observação artesanal',
        valor: 'Dimensional e planicidade podem variar por ser artesanal',
      },
    ],
  },
  {
    id: 'pavers-tijolinho',
    topico: 'ladrilho',
    nome: 'Pavers Tijolinho',
    categoria: 'Pavimentação · Cimento CPV',
    descricao:
      'Paver tijolinho para pavimentação intertravada produzido artesanalmente em cimento CPV com aditivo plastificante, fibras e agregados de brita. Oferece acabamento uniforme de face e planicidade, com peças sem rebarbas ou quebras.',
    fotos: [
      '/pecas/pavers-tijolinho/imagem-pavers-tijolinho.jpg',
      '/pecas/pavers-tijolinho/imagem-pavers-tijolinho-2.jpg',
      '/pecas/pavers-tijolinho/imagem-pavers-tijolinho-3.jpg',
      '/pecas/pavers-tijolinho/imagem-pavers-tijolinho-4.jpg',
    ],
    fichaTecnica: [
      { rotulo: 'Material', valor: 'Cimento CPV' },
      {
        rotulo: 'Composição',
        valor: 'Aditivo plastificante, fibras, areia de brita, brita e brita média',
      },
      { rotulo: 'Código (Cimento)', valor: '3350' },
      { rotulo: 'Dimensional', valor: '20 × 10 cm · espessura de 6 cm' },
      { rotulo: 'Rendimento', valor: '50 peças/m²' },
      { rotulo: 'Cor in natura', valor: 'Cinza em cimento' },
      {
        rotulo: 'Acabamento',
        valor: 'Peça sem rebarbas ou quebras, com melhor acabamento de face e planicidade',
      },
      {
        rotulo: 'Observação artesanal',
        valor: 'Dimensional, cor, planicidade e furos inerentes ao processo podem variar por ser artesanal',
      },
    ],
  },
  {
    id: 'cobogo-star',
    topico: 'cobogo',
    nome: 'Cobogó Star',
    categoria: 'Cobogó · Cimento CPV ou Gesso',
    descricao:
      'Elemento arquitetônico vazado que permite passagem de luz e ventilação natural, criando efeitos visuais e de sombra em divisórias, fachadas e ambientes internos. Possui desenho geométrico na face frontal com verso reto e canaletas vertical e horizontal para acomodação de ferragens. Produzido em gesso leve para interiores ou em cimento (CPV) para maior resistência inclusive em áreas externas.',
    fotos: [
      '/pecas/cobogo-star/cobogo-star.jpg',
      '/pecas/cobogo-star/cobogo-star-2.jpg',
      '/pecas/cobogo-star/cobogo-star-3.jpg',
      '/pecas/cobogo-star/cobogo-star-4.jpg',
      '/pecas/cobogo-star/cobogo-star-5.jpg',
      '/pecas/cobogo-star/cobogo-star-6.jpg',
      '/pecas/cobogo-star/cobogo-star-7.jpg',
      '/pecas/cobogo-star/cobogo-star-8.jpg',
      '/pecas/cobogo-star/cobogo-star-9.jpg',
      '/pecas/cobogo-star/cobogo-star-10.jpg',
    ],
    fichaTecnica: [
      { rotulo: 'Material', valor: 'Cimento CPV ou gesso' },
      { rotulo: 'Código (Cimento)', valor: '3373' },
      { rotulo: 'Código (Gesso)', valor: '3374' },
      { rotulo: 'Dimensional', valor: '30 × 30 cm · espessura de 8 cm' },
      { rotulo: 'Rendimento', valor: '11 peças/m²' },
      { rotulo: 'Cor in natura', valor: 'Cinza em cimento · Branco em gesso' },
      {
        rotulo: 'Face e estrutura',
        valor: 'Desenho na face frontal com verso reto · canaletas para ferragem vertical e horizontal',
      },
      { rotulo: 'Acabamento', valor: 'Aceita pintura profissional' },
      {
        rotulo: 'Observação artesanal',
        valor: 'Dimensional e planicidade podem variar por ser artesanal',
      },
    ],
  },
  {
    id: 'cobogo-arabe',
    topico: 'cobogo',
    nome: 'Cobogó Árabe',
    categoria: 'Cobogó · Cimento CPV',
    descricao:
      'Elemento arquitetônico vazado produzido em cimento CPV com desenho geométrico árabe, que permite passagem de luz e ventilação natural criando efeitos marcantes de sombra. Versátil para divisórias, fachadas, áreas externas e elementos decorativos internos, aceitando primer e pintura profissional.',
    fotos: [
      '/pecas/cobogo-arabe/cobogo-arabe.jpg',
      '/pecas/cobogo-arabe/cobogo-arabe-2.jpg',
      '/pecas/cobogo-arabe/cobogo-arabe-3.jpg',
    ],
    fichaTecnica: [
      { rotulo: 'Material', valor: 'Cimento CPV' },
      { rotulo: 'Código (Cimento)', valor: '3371' },
      { rotulo: 'Dimensional', valor: '39 × 39 cm · espessura de 7 cm' },
      { rotulo: 'Rendimento', valor: '6,6 peças/m²' },
      { rotulo: 'Cor in natura', valor: 'Cinza em cimento' },
      { rotulo: 'Acabamento', valor: 'Aceita primer e pintura profissional' },
      {
        rotulo: 'Observação artesanal',
        valor: 'Dimensional e planicidade podem variar por ser artesanal',
      },
    ],
  },
  {
    id: 'cobogo-floral',
    topico: 'cobogo',
    nome: 'Cobogó Floral',
    categoria: 'Cobogó · Cimento CPV',
    descricao:
      'Elemento arquitetônico vazado produzido em cimento CPV com desenho floral simétrico, que permite passagem de luz e ventilação natural criando efeitos marcantes de sombra. Versátil para divisórias, fachadas, áreas externas e elementos decorativos internos, aceitando primer e pintura profissional.',
    fotos: [
      '/pecas/cobogo-floral/cobogo-floral.jpg',
      '/pecas/cobogo-floral/cobogo-floral-2.jpg',
      '/pecas/cobogo-floral/cobogo-floral-3.webp',
      '/pecas/cobogo-floral/cobogo-floral-4.jpg',
      '/pecas/cobogo-floral/cobogo-floral-5.jpg',
      '/pecas/cobogo-floral/cobogo-floral-6.webp',
      '/pecas/cobogo-floral/cobogo-floral-7.webp',
      '/pecas/cobogo-floral/cobogo-floral-8.jpg',
      '/pecas/cobogo-floral/cobogo-floral-video.mp4',
    ],
    fichaTecnica: [
      { rotulo: 'Material', valor: 'Cimento CPV' },
      { rotulo: 'Código (Cimento)', valor: '3372' },
      { rotulo: 'Dimensional', valor: '39 × 39 cm · espessura de 7 cm' },
      { rotulo: 'Rendimento', valor: '6,6 peças/m²' },
      { rotulo: 'Cor in natura', valor: 'Cinza em cimento' },
      { rotulo: 'Acabamento', valor: 'Aceita primer e pintura profissional' },
      {
        rotulo: 'Observação artesanal',
        valor: 'Dimensional e planicidade podem variar por ser artesanal',
      },
    ],
  },
  {
    id: 'cobogo-anti-chuva',
    topico: 'cobogo',
    nome: 'Cobogó Anti-Chuva',
    categoria: 'Cobogó · Cimento',
    descricao:
      'Elemento arquitetônico vazado fabricado em cimento no modelo anti-chuva, oferecendo ventilação e iluminação natural com maior proteção em fachadas e divisórias. Produzido na cor cinza in natura, com opção de parte traseira rústica ou rebocada conforme escolha do cliente.',
    fotos: [
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva.jpg',
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-2.webp',
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-3.jpg',
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-4.jpg',
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-5.jpg',
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-6.jpg',
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-7.jpg',
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-8.jpg',
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-video.mp4',
    ],
    focoFotos: {
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-5.jpg': '50% 28%',
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-7.jpg': '50% 24%',
      '/pecas/cobogo-anti-chuva/cobogo-anti-chuva-8.jpg': '50% 18%',
    },
    fichaTecnica: [
      { rotulo: 'Material', valor: 'Cimento' },
      { rotulo: 'Código (Cimento)', valor: '3343' },
      { rotulo: 'Dimensional', valor: '39 × 39 cm · espessura de 7 cm' },
      { rotulo: 'Rendimento', valor: '6,2 peças/m²' },
      { rotulo: 'Cor in natura', valor: 'Cinza em cimento' },
      {
        rotulo: 'Parte traseira',
        valor: 'Rústica ou rebocada, conforme escolha do cliente',
      },
      {
        rotulo: 'Observação artesanal',
        valor: 'Dimensional e planicidade podem variar por ser artesanal',
      },
    ],
  },
];

/**
 * Agrupa as peças pelos tópicos configurados em TOPICOS, exibindo somente os que possuem peças.
 */
export function agruparPecasPorTopico(pecas: Peca[]): GrupoTopico[] {
  const grupos: GrupoTopico[] = [];
  const idsConhecidos = new Set(TOPICOS.map((t) => t.id));

  for (const topico of TOPICOS) {
    const pecasDoTopico = pecas.filter((peca) => peca.topico === topico.id);
    if (pecasDoTopico.length > 0) {
      grupos.push({ topico, pecas: pecasDoTopico });
    }
  }

  const extrasPorId = new Map<string, Peca[]>();
  for (const peca of pecas) {
    if (!idsConhecidos.has(peca.topico)) {
      const lista = extrasPorId.get(peca.topico) ?? [];
      lista.push(peca);
      extrasPorId.set(peca.topico, lista);
    }
  }

  for (const [id, pecasExtras] of extrasPorId) {
    grupos.push({
      topico: {
        id,
        titulo: id,
        subtitulo: '',
      },
      pecas: pecasExtras,
    });
  }

  return grupos;
}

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
