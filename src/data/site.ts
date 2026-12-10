// Dados verificados em: Instagram @oficinameumecanico (bio, posts e destaques) e perfil do Google Maps.
// Não acrescente informação sem fonte pública.

export const contact = {
  whatsapp: '5581999039933',
  whatsappLabel: '(81) 99903-9933',
  phone: '558130192844',
  phoneLabel: '(81) 3019-2844',
  instagram: 'https://www.instagram.com/oficinameumecanico/',
  instagramHandle: '@oficinameumecanico',
  street: 'Av. Mônaco, 370',
  district: 'Imbiribeira',
  city: 'Recife – PE',
  cep: '51180-180',
  mapsUrl: 'https://maps.app.goo.gl/EBTZb9TSEu8TdHG3A',
  routeUrl: 'https://www.google.com/maps/dir/?api=1&destination=-8.099548,-34.9135526',
  mapEmbed: 'https://www.google.com/maps?q=-8.099548,-34.9135526&z=16&hl=pt-BR&output=embed',
  hours: [
    { days: 'Segunda a sexta', time: '8h às 17h30' },
    { days: 'Sábado', time: '8h às 12h' },
    { days: 'Domingo', time: 'Fechado' },
  ],
  rating: { score: '4,6', count: 91 },
}

export const defaultMessage =
  'Olá! Conheci a Oficina Meu Mecânico pelo site e gostaria de solicitar um orçamento.'

export const nav = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre a oficina' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'estrutura', label: 'Estrutura' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'contato', label: 'Contato' },
]

export type Service = {
  id: string
  title: string
  short: string
  description: string
  points: string[]
  image: string
  illustrative: boolean
  icon: 'injector' | 'scan' | 'engine' | 'axle' | 'bolt' | 'fleet' | 'siren' | 'wash'
}

export const services: Service[] = [
  {
    id: 'injecao',
    title: 'Injeção eletrônica diesel',
    short: 'Injeção',
    description:
      'Diagnóstico de perda de força e falhas no sistema de injeção, com teste e calibração de bicos injetores em bancada.',
    points: ['Common rail, bomba de alta e bicos', 'Codificação de injetores Bosch e Denso'],
    image: 'injecao',
    illustrative: true,
    icon: 'injector',
  },
  {
    id: 'diagnostico',
    title: 'Diagnóstico eletrônico',
    short: 'Diagnóstico',
    description:
      'Leitura e análise eletrônica para encontrar a causa do problema antes de trocar qualquer peça.',
    points: ['Diagnóstico de ARLA 32 e sonda de NOx', 'Teste de eficiência do catalisador'],
    image: 'diagnostico',
    illustrative: true,
    icon: 'scan',
  },
  {
    id: 'motor',
    title: 'Mecânica de motor',
    short: 'Motor',
    description:
      'Manutenção e reparo de motores diesel de linha pesada, com avaliação técnica e explicação clara do que precisa ser feito.',
    points: ['Revisão de óleo e filtros', 'Sistema de arrefecimento e aditivos'],
    image: 'motor',
    illustrative: true,
    icon: 'engine',
  },
  {
    id: 'freios-suspensao',
    title: 'Freios, suspensão e câmbio',
    short: 'Freios e suspensão',
    description:
      'Revisão do sistema de freio, suspensão e transmissão para o caminhão rodar com segurança e estabilidade.',
    points: ['Embuchamento de manga de eixo', 'Revisão completa de freios'],
    image: 'freios',
    illustrative: true,
    icon: 'axle',
  },
  {
    id: 'eletrica',
    title: 'Elétrica e eletrônica',
    short: 'Elétrica',
    description:
      'Parte elétrica da linha diesel, com bancada própria para eletrônica e atendimento elétrico também no socorro.',
    points: ['Eletricista dedicado à linha diesel', 'Bancada de eletrônica'],
    image: 'r-bancada-eletronica',
    illustrative: false,
    icon: 'bolt',
  },
  {
    id: 'frotas',
    title: 'Preventiva e gestão de frotas',
    short: 'Frotas',
    description:
      'Gestão de manutenção para transportadoras, empresas de logística e indústria, com atendimento ágil para manter a frota rodando.',
    points: ['Manutenção preventiva', 'Atendimento rápido para frotas'],
    image: 'frota',
    illustrative: true,
    icon: 'fleet',
  },
  {
    id: 'socorro',
    title: 'Socorro mecânico',
    short: 'Socorro',
    description:
      'Caminhão parado na estrada? A equipe vai até você com estrutura para resgate e diagnóstico no local.',
    points: ['Resgate 24h', 'Socorro mecânico e elétrico'],
    image: 'socorro',
    illustrative: true,
    icon: 'siren',
  },
  {
    id: 'lava-jato',
    title: 'Lava jato de caminhões',
    short: 'Lava jato',
    description:
      'Lava jato próprio para caminhões, para o veículo sair da oficina cuidado por dentro e por fora.',
    points: ['Lavagem e lubrificação', 'Higienização de cabine e leva e traz'],
    image: 'lavajato',
    illustrative: true,
    icon: 'wash',
  },
]

export type Photo = {
  src: string
  alt: string
  w: number
  h: number
  group: 'oficina' | 'servicos' | 'equipe'
}

// Todas fotografias reais publicadas pela oficina (Instagram) ou no perfil do Google Maps.
export const gallery: Photo[] = [
  { src: 'r-atendimento', alt: 'Ana Paula Rodrigues atendendo um cliente na recepção da oficina', w: 1272, h: 1400, group: 'equipe' },
  { src: 'r-bancadas-bicos', alt: 'Bancadas de teste e calibração de bicos injetores', w: 1600, h: 720, group: 'oficina' },
  { src: 'r-equipe', alt: 'Equipe da Oficina Meu Mecânico reunida na oficina', w: 1080, h: 520, group: 'equipe' },
  { src: 'r-motor_real', alt: 'Motor diesel em manutenção com a cabine do caminhão basculada', w: 1080, h: 1120, group: 'servicos' },
  { src: 'r-rampa', alt: 'Caminhão baú posicionado na rampa de inspeção', w: 891, h: 1600, group: 'oficina' },
  { src: 'r-bancada-eletronica', alt: 'Técnico trabalhando na bancada de eletrônica', w: 1200, h: 1600, group: 'servicos' },
  { src: 'r-aperto', alt: 'Ana Paula cumprimenta um cliente em frente ao painel com o logotipo da oficina', w: 1400, h: 1368, group: 'equipe' },
  { src: 'r-ventoinha', alt: 'Troca de ventoinha do sistema de arrefecimento', w: 720, h: 1280, group: 'servicos' },
  { src: 'r-basculante', alt: 'Caminhão basculante atendido na oficina', w: 1290, h: 1300, group: 'oficina' },
  { src: 'r-manga', alt: 'Manga de eixo após serviço de embuchamento', w: 1080, h: 640, group: 'servicos' },
  { src: 'r-fundadora', alt: 'Ana Paula Rodrigues segurando uma chave combinada em frente a caminhões', w: 1365, h: 1020, group: 'equipe' },
  { src: 'r-bau', alt: 'Caminhão baú no pátio da oficina', w: 1220, h: 1400, group: 'oficina' },
  { src: 'r-recepcao', alt: 'Recepção, estoque e financeiro da oficina', w: 1600, h: 720, group: 'oficina' },
]

export const reviews = [
  {
    name: 'Alexandre A.',
    text: 'Atendimento, transparência e solução do problema em tempo reduzido, e preço competitivo. O melhor é a garantia, que além de resolver te passa segurança.',
  },
  { name: 'Fernando S.', text: 'Ótimo atendimento, profissional qualificado. Super recomendo, nota 10.' },
  { name: 'Júlio L.', text: 'Atendimento muito bom e serviço de alta qualidade.' },
]
