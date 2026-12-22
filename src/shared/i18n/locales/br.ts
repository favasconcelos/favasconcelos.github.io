import type { Translation } from '@/shared/i18n/types';

export const br: Translation = {
  meta: {
    description: 'Engenheiro de Software Sênior e Líder do Frontend Chapter na adidas. Construo plataformas de micro-frontends, ferramentas de IA e sistemas cloud-native.',
    ogTitle: 'Felipe Vasconcelos — Engenheiro de Software Sênior',
    ogDescription: 'Líder do Frontend Chapter na adidas. Construo plataformas de micro-frontends, ferramentas de IA e sistemas cloud-native.',
    twitterTitle: 'Felipe Vasconcelos — Engenheiro de Software Sênior',
    twitterDescription: 'Líder do Frontend Chapter na adidas. Construo plataformas de micro-frontends, ferramentas de IA e sistemas cloud-native.',
  },
  skipToContent: 'Pular para o conteúdo',
  hero: {
    role: 'Engenheiro de Software Sênior',
    tagline: 'Líder do Frontend Chapter na adidas. Construo plataformas de micro-frontends, ferramentas de IA e sistemas cloud-native.',
    location: 'Zaragoza, Espanha',
    origin: 'Natural de Recife, Brasil',
  },
  about: {
    title: 'Sobre',
    paragraphs: [
      'Engenheiro de Software Sênior com mais de 15 anos construindo produtos full-stack em mobile, web e cloud. Lidero uma equipe de 3 engenheiros, colidero o Frontend Chapter e sou responsável pela arquitetura de uma plataforma de micro-frontends usada por vários times de produto. Crio integrações personalizadas com IA usando ferramentas MCP que conectam sistemas de engenharia e aceleram a entrega.',
    ],
  },
  experience: {
    title: 'Experiência',
    roles: [
      {
        company: 'adidas',
        title: 'Engenheiro de Software Sênior · Líder do Frontend Chapter',
        period: 'Jun 2019 até o momento',
        location: 'Zaragoza, Espanha',
        sections: [
          {
            heading: 'Liderança',
            items: [
              'Gerencio 3 reportes diretos com reuniões 1:1, avaliações de desempenho e planejamento de carreira',
              'Colidero o Frontend Chapter como um dos 3 líderes técnicos, definindo padrões de arquitetura para a plataforma de micro-frontends',
            ],
          },
          {
            heading: 'Integração de IA e Ferramentas',
            items: [
              'Construí uma cadeia de ferramentas MCP integrando Instana, Bitbucket, Jira, Confluence e GitHub para permitir fluxos de trabalho assistidos por IA',
              'Conduzi um experimento de um mês de entrega acelerada por IA combinando GitHub Copilot, Figma AI e ferramentas MCP personalizadas',
              'Construindo um servidor MCP que indexa vários repositórios em uma base de conhecimento consultável para agentes de IA em todo o departamento',
            ],
          },
          {
            heading: 'Engenharia de Plataforma',
            items: [
              'Liderei a reescrita de um sistema legado entregue em 2 meses contra uma estimativa de 1 ano, integrando ferramentas de IA em todas as disciplinas de engenharia',
              'Projetei um sistema de notificações em tempo real na AWS (CDK, Lambda, DynamoDB, API Gateway) atendendo ~3.000 usuários simultâneos',
              'Migrei o shell de micro-frontends de Webpack para Vite; reescrevi pipelines de bibliotecas compartilhadas do Jenkins em Groovy para reutilização entre times',
              'Liderei a migração de Jest para Vitest. O tempo de CI caiu mais de 40%, medido com Hyperfine em vários ambientes',
            ],
          },
        ],
      },
      {
        company: 'Stellar Fusion',
        title: 'Engenheiro Full-Stack (Contrato)',
        period: 'Jun 2021 a Jul 2022',
        location: 'Remoto',
        highlights: [
          'Liderei o desenvolvimento full-stack como líder de equipe (React + Node.js)',
          'Construí um motor de avaliação de fórmulas inspirado no Excel executando isomorficamente no navegador e no backend',
        ],
      },
      {
        company: 'CESAR · Samsung · Motorola',
        title: 'Engenheiro de Software → Líder Técnico',
        period: 'Dez 2010 a Mai 2019',
        location: 'Recife, Brasil',
        highlights: [
          'Construí mais de 20 aplicativos Android publicados na Samsung App Store ao longo de cinco anos',
          'Lancei o Kids Mode, um launcher sandbox adotado como produto Samsung',
          'Construí infraestrutura escalável na AWS (CDK, Lambda, SQS, CloudFormation) e web scrapers em tempo real',
          'Desenvolvi dashboards React/Java/MySQL para equipes de liderança no local em Chicago',
        ],
      },
    ],
  },
  skills: {
    title: 'Habilidades',
    groups: [
      { label: 'Linguagens e Runtimes', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Node.js', 'Bun'] },
      { label: 'Frameworks', items: ['React', 'NestJS', 'Tailwind CSS'] },
      { label: 'Ferramentas de Build', items: ['Vite', 'Webpack', 'Turbopack', 'RSPack'] },
      { label: 'Cloud e Infra', items: ['AWS', 'Kubernetes', 'Docker'] },
      { label: 'CI/CD', items: ['GitHub Actions', 'Jenkins'] },
      { label: 'IA e Automação', items: ['MCP', 'GitHub Copilot', 'Opencode'] },
    ],
  },
  contact: {
    title: 'Entre em Contato',
    links: {
      linkedIn: 'LinkedIn',
      gitHub: 'GitHub',
      email: 'E-mail',
      resume: 'Currículo',
    },
    externalHint: '(abre em uma nova aba)',
    copyright: '© {year} Felipe Vasconcelos',
  },
  languageSwitcher: {
    label: 'Selecionar idioma',
    languages: {
      en: 'Inglês',
      br: 'Português (Brasil)',
      es: 'Espanhol',
    },
  },
  themeToggle: {
    light: 'Mudar para tema claro',
    dark: 'Mudar para tema escuro',
  },
  errors: {
    title: 'Algo deu errado',
    description: 'A página não carregou. Tente novamente.',
    retry: 'Tentar novamente',
  },
  blog: {
    navBlog: 'Blog',
    navHome: 'Início',
    title: 'Blog',
    description: 'Notas sobre micro-frontends, ferramentas de build, infraestrutura cloud e engenharia assistida por IA.',
    languageNote: 'Os posts são escritos em inglês.',
    empty: 'Nenhum post ainda.',
    loadingPosts: 'Carregando posts…',
    loadingBody: 'Preparando o post…',
    tagsLabel: 'Tags',
    clearFilter: 'Limpar filtro',
    readingTime: '{minutes} min de leitura',
    backToPosts: 'Voltar para todos os posts',
    draft: 'Rascunho',
    notFoundTitle: 'Página não encontrada',
    notFoundText: 'A página que você procura não existe. O resto do site continua aqui.',
    backHome: 'Voltar para o início',
  },
  notFound: {
    readBlog: 'Ler o blog',
    trace: {
      routeTrace: 'trace da rota',
      command: 'Comando',
      log: 'Saída do trace da rota',
      error: 'erro: nenhuma rota corresponde a esse caminho.',
      hint: 'dica: {branch} é uma rota real.',
      placeholder: 'home, blog, help…',
      promptHint: 'Digite home, blog ou help.',
      helpHome: 'home — ir para a página inicial',
      helpBlog: 'blog — abrir o blog',
      helpHelp: 'help — listar estes comandos',
      unknown: 'comando não encontrado: {cmd}. Tente help.',
    },
    shelf: {
      title: 'Enquanto você está aqui',
      blurb: 'Algumas notas do blog. Os posts são escritos em inglês.',
      latest: 'Mais recente',
      sameShelf: 'Mesma prateleira',
      firstNote: 'Primeira nota',
      allWriting: 'Todos os textos',
    },
  },
};
