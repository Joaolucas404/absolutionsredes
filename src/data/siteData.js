import {
  BadgeCheck,
  Building2,
  Cable,
  Camera,
  CheckCircle2,
  Clock3,
  Headphones,
  KeyRound,
  MapPin,
  Network,
  Router,
  ShieldCheck,
  Sparkles,
  Star,
  UsersRound,
  Wifi,
  Wrench,
} from 'lucide-react';

export const contact = {
  whatsapp: '5527996708858',
  phone: '(27) 99670-8858',
  email: 'contato@absolutionsredes.com.br',
  instagram: '@absolutionsredes',
  facebook: 'AB Solutions Redes',
};

export const navItems = [
  ['Início', 'inicio'],
  ['Serviços', 'servicos'],
  ['Sobre Nós', 'sobre'],
  ['Projetos', 'projetos'],
  ['Contato', 'contato'],
];

export const services = [
  {
    icon: Network,
    title: 'Infraestrutura de Redes',
    text: 'Projeto, instalação e organização de redes corporativas com alta disponibilidade.',
    details:
      'Planejamento, montagem e reorganização de redes para manter sua operação estável, segura e preparada para crescer.',
    features: ['Projeto de rack, switches e pontos de rede', 'Organização e identificação de cabos', 'Testes de conectividade e desempenho'],
    deliverables: ['Diagnóstico técnico', 'Instalação limpa', 'Orientação de uso'],
  },
  {
    icon: Wifi,
    title: 'Wi-Fi Empresarial e Residencial',
    text: 'Cobertura completa, roaming inteligente e performance para ambientes exigentes.',
    details:
      'Cobertura sem fio pensada para eliminar pontos cegos e manter boa experiência em casas, escritórios e ambientes comerciais.',
    features: ['Mapeamento de cobertura', 'Access points e roteadores configurados', 'Rede de visitantes e segurança'],
    deliverables: ['Melhor alcance do sinal', 'Senha e acesso organizados', 'Configuração pronta para uso'],
  },
  {
    icon: Camera,
    title: 'CFTV e Monitoramento',
    text: 'Instalação, configuração e expansão de câmeras de segurança IP e analógicas.',
    details:
      'Instalação e ajuste de câmeras para proteger pontos estratégicos, com acesso remoto e gravação configurada conforme o ambiente.',
    features: ['Definição dos pontos de câmera', 'Instalação de DVR, NVR e câmeras IP', 'Acesso pelo celular e computador'],
    deliverables: ['Monitoramento funcional', 'Imagem ajustada', 'Cliente orientado para acessar'],
  },
  {
    icon: KeyRound,
    title: 'Controle de Acesso',
    text: 'Soluções inteligentes para empresas, condomínios e áreas restritas.',
    details:
      'Implantação de controle de entrada e saída com biometria, tag, senha ou cartão para aumentar a segurança de áreas restritas.',
    features: ['Leitores biométricos e controladoras', 'Cadastro de usuários e permissões', 'Ajuste para condomínios e empresas'],
    deliverables: ['Acesso organizado', 'Mais segurança', 'Treinamento básico de operação'],
  },
  {
    icon: Wrench,
    title: 'Suporte Técnico',
    text: 'Manutenção preventiva e corretiva para reduzir paradas e aumentar a confiabilidade.',
    details:
      'Atendimento técnico para diagnosticar falhas, corrigir instabilidades e manter equipamentos de rede e segurança funcionando.',
    features: ['Diagnóstico de rede e equipamentos', 'Manutenção preventiva e corretiva', 'Substituição e configuração de dispositivos'],
    deliverables: ['Menos paradas', 'Relato do problema encontrado', 'Recomendações de melhoria'],
  },
  {
    icon: Cable,
    title: 'Cabeamento Estruturado',
    text: 'Infraestrutura organizada, documentada e preparada para crescimento.',
    details:
      'Passagem, organização e identificação de cabos para redes mais confiáveis, com acabamento profissional e manutenção facilitada.',
    features: ['Passagem de cabos e pontos lógicos', 'Patch panel, rack e organizadores', 'Identificação dos pontos instalados'],
    deliverables: ['Infraestrutura padronizada', 'Rack mais organizado', 'Base pronta para expansão'],
  },
];

export const differentials = [
  [Clock3, 'Atendimento rápido e eficiente'],
  [Sparkles, 'Projetos personalizados'],
  [BadgeCheck, 'Equipamentos de qualidade'],
  [Headphones, 'Suporte especializado'],
  [Building2, 'Soluções empresariais e residenciais'],
  [UsersRound, 'Equipe qualificada'],
];

export const projects = [
  {
    title: 'Rack corporativo organizado',
    category: 'Infraestrutura de Redes',
    image: '/assets/projects/rack-cabeamento-estruturado.jpg',
    description: 'Organização de rack, patch panels, switches e cabeamento estruturado para operação empresarial.',
  },
  {
    title: 'Cabeamento estruturado em rack',
    category: 'Cabeamento Estruturado',
    image: '/assets/projects/rack-organizado-blue-cables.jpg',
    description: 'Padronização visual e técnica de cabos, identificação de pontos e distribuição em rack.',
  },
  {
    title: 'Switches e patch panel',
    category: 'Redes Corporativas',
    image: '/assets/projects/rack-switches-patch-panel.jpg',
    description: 'Instalação e interligação de switches, patch panels e equipamentos de rede em ambiente técnico.',
  },
  {
    title: 'CFTV interno',
    category: 'CFTV e Monitoramento',
    image: '/assets/projects/cftv-interno.jpg',
    description: 'Câmeras internas instaladas em pontos estratégicos para segurança e monitoramento contínuo.',
  },
  {
    title: 'CFTV externo residencial',
    category: 'Segurança Eletrônica',
    image: '/assets/projects/cftv-externo.jpg',
    description: 'Instalação de câmera externa com passagem de infraestrutura e ajuste de área de cobertura.',
  },
  {
    title: 'Controle de acesso biométrico',
    category: 'Controle de Acesso',
    image: '/assets/projects/controle-acesso-biometria.jpg',
    description: 'Equipamento biométrico para acesso controlado, reforçando segurança em áreas restritas.',
  },
  {
    title: 'Manutenção em painel técnico',
    category: 'Suporte Técnico',
    image: '/assets/projects/manutencao-painel-industrial.jpg',
    description: 'Atendimento especializado em painel com organização, diagnóstico e manutenção de conexões.',
  },
  {
    title: 'Suporte em switch e equipamentos',
    category: 'Suporte Técnico',
    image: '/assets/projects/suporte-switch-bancada.jpg',
    description: 'Configuração, revisão e testes de conectividade em equipamentos de rede e pontos de acesso.',
  },
  {
    title: 'Cardápios digitais',
    category: 'Soluções Comerciais',
    image: '/assets/projects/cardapios-digitais.jpg',
    description: 'Instalação e organização de telas comerciais para comunicação visual e operação de loja.',
  },
  {
    title: 'PDV integrado em loja',
    category: 'Automação Comercial',
    image: '/assets/projects/pdv-integrado.jpg',
    description: 'Integração de monitores, terminais e conectividade para operação de ponto de venda.',
  },
  {
    title: 'Terminal PDV e impressora',
    category: 'Automação Comercial',
    image: '/assets/projects/terminal-pdv-impressora.jpg',
    description: 'Montagem de terminal de atendimento com impressora, gaveta e sistema de operação.',
  },
  {
    title: 'Rack e CFTV de loja',
    category: 'Infraestrutura Comercial',
    image: '/assets/projects/rack-loja-cftv.jpg',
    description: 'Infraestrutura de rede, energia protegida e monitoramento para ambiente comercial.',
  },
];

export const testimonials = [
  {
    name: 'Marcos Almeida',
    role: 'Administrador, Clínica Vitória',
    text: 'A equipe entregou uma rede estável, organizada e com suporte muito rápido. O atendimento foi excelente do projeto à instalação.',
  },
  {
    name: 'Fernanda Rocha',
    role: 'Síndica profissional',
    text: 'Modernizamos o monitoramento e o controle de acesso do condomínio com muita segurança e clareza em cada etapa.',
  },
  {
    name: 'Rafael Mendes',
    role: 'Gestor de operações',
    text: 'Precisávamos de Wi-Fi confiável para a empresa inteira. A solução ficou limpa, documentada e com ótima performance.',
  },
];

export const coverage = ['Vila Velha', 'Vitória', 'Serra', 'Cariacica', 'Viana', 'Guarapari'];

export const stats = [
  ['Redes', 'Planejamento técnico'],
  ['Wi-Fi', 'Cobertura inteligente'],
  ['CFTV', 'Ambientes protegidos'],
  ['Suporte', 'Operação assistida'],
];

export const trustItems = [
  [ShieldCheck, 'Segurança'],
  [Router, 'Performance'],
  [CheckCircle2, 'Confiabilidade'],
  [Star, 'Atendimento premium'],
];

export const mapPins = [
  [MapPin, 'Grande Vitória'],
  [MapPin, 'Atendimento local'],
  [MapPin, 'Projetos sob demanda'],
];
