import type { Translation } from '@/shared/i18n/types';

export const en: Translation = {
  meta: {
    description: 'Senior Software Engineer and Frontend Chapter Lead at adidas. I build micro-frontend platforms, AI tooling and cloud-native systems.',
    ogTitle: 'Felipe Vasconcelos — Senior Software Engineer',
    ogDescription: 'Frontend Chapter Lead at adidas. I build micro-frontend platforms, AI tooling and cloud-native systems.',
    twitterTitle: 'Felipe Vasconcelos — Senior Software Engineer',
    twitterDescription: 'Frontend Chapter Lead at adidas. I build micro-frontend platforms, AI tooling and cloud-native systems.',
  },
  skipToContent: 'Skip to content',
  hero: {
    role: 'Senior Software Engineer',
    tagline: 'Frontend Chapter Lead at adidas. I build micro-frontend platforms, AI tooling and cloud-native systems.',
    location: 'Zaragoza, Spain',
    origin: 'Originally from Recife, Brazil',
  },
  about: {
    title: 'About',
    paragraphs: [
      'Senior Software Engineer with 15+ years building full-stack products across mobile, web, and cloud. I lead a team of 3 engineers, co-lead the Frontend Chapter, and own the architecture of a micro-frontend platform used across multiple product teams. I build custom AI integrations using MCP tooling that connects engineering systems and accelerates delivery.',
    ],
  },
  experience: {
    title: 'Experience',
    roles: [
      {
        company: 'adidas',
        title: 'Senior Software Engineer · Frontend Chapter Lead',
        period: 'Jun 2019 to Present',
        location: 'Zaragoza, Spain',
        sections: [
          {
            heading: 'Leadership',
            items: [
              'Manage 3 direct reports through regular 1:1s, performance reviews, and career planning',
              'Co-lead the Frontend Chapter as 1 of 3 technical leads, setting architecture standards across the micro-frontend platform',
            ],
          },
          {
            heading: 'AI Integration & Tooling',
            items: [
              'Built a custom MCP toolchain integrating Instana, Bitbucket, Jira, Confluence, and GitHub to enable AI-assisted engineering workflows',
              'Ran a one-month AI-accelerated delivery experiment combining GitHub Copilot, Figma AI, and custom MCP tooling',
              'Building an MCP server that indexes multiple repositories into a single queryable knowledge base for AI agents across the department',
            ],
          },
          {
            heading: 'Platform Engineering',
            items: [
              'Led legacy system rewrite delivered in 2 months against a 1-year estimate, integrating AI tooling across all engineering disciplines',
              'Designed AWS real-time notification system (CDK, Lambda, DynamoDB, API Gateway) serving ~3,000 concurrent users',
              'Migrated micro-frontend shell from Webpack to Vite; rewrote Jenkins shared library pipelines in Groovy for cross-team reuse',
              'Led the Jest → Vitest migration. CI time dropped 40%+, benchmarked with Hyperfine across multiple environments',
            ],
          },
        ],
      },
      {
        company: 'Stellar Fusion',
        title: 'Full-Stack Engineer (Contract)',
        period: 'Jun 2021 to Jul 2022',
        location: 'Remote',
        highlights: ['Led full-stack development as team lead (React + Node.js)', 'Built an Excel-inspired formula evaluation engine running isomorphically in browser and backend'],
      },
      {
        company: 'CESAR · Samsung · Motorola',
        title: 'Software Engineer → Technical Lead',
        period: 'Dec 2010 to May 2019',
        location: 'Recife, Brazil',
        highlights: [
          'Built 20+ Android apps published on the Samsung App Store over five years',
          'Shipped Kids Mode, a sandboxed launcher adopted as a Samsung product',
          'Built scalable AWS infrastructure (CDK, Lambda, SQS, CloudFormation) and real-time web scrapers',
          'Developed React/Java/MySQL dashboards for leadership teams on-site in Chicago',
        ],
      },
    ],
  },
  skills: {
    title: 'Skills',
    groups: [
      { label: 'Languages & Runtimes', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Node.js', 'Bun'] },
      { label: 'Frameworks', items: ['React', 'NestJS', 'Tailwind CSS'] },
      { label: 'Build Tools', items: ['Vite', 'Webpack', 'Turbopack', 'RSPack'] },
      { label: 'Cloud & Infra', items: ['AWS', 'Kubernetes', 'Docker'] },
      { label: 'CI/CD', items: ['GitHub Actions', 'Jenkins'] },
      { label: 'AI & Automation', items: ['MCP', 'GitHub Copilot', 'Opencode'] },
    ],
  },
  contact: {
    title: 'Get in Touch',
    links: {
      linkedIn: 'LinkedIn',
      gitHub: 'GitHub',
      email: 'Email',
      resume: 'Resume',
    },
    externalHint: '(opens in a new tab)',
    copyright: '© {year} Felipe Vasconcelos',
  },
  languageSwitcher: {
    label: 'Select language',
    languages: {
      en: 'English',
      br: 'Portuguese (Brazil)',
      es: 'Spanish',
    },
  },
  themeToggle: {
    light: 'Switch to light theme',
    dark: 'Switch to dark theme',
  },
  errors: {
    title: 'Something went wrong',
    description: 'This page failed to load. Try again.',
    retry: 'Try again',
  },
  blog: {
    navBlog: 'Blog',
    navHome: 'Home',
    title: 'Blog',
    description: 'Notes on micro-frontends, build tooling, cloud infrastructure and AI-assisted engineering.',
    languageNote: 'Posts are written in English.',
    empty: 'No posts yet.',
    loadingPosts: 'Loading posts…',
    loadingBody: 'Preparing the post…',
    tagsLabel: 'Tags',
    clearFilter: 'Clear filter',
    readingTime: '{minutes} min read',
    backToPosts: 'Back to all posts',
    draft: 'Draft',
    notFoundTitle: 'Page not found',
    notFoundText: 'The page you are looking for does not exist. The rest of the site is still here.',
    backHome: 'Back to home',
  },
  notFound: {
    readBlog: 'Read the blog',
    trace: {
      routeTrace: 'route trace',
      command: 'Command',
      log: 'Route trace output',
      error: 'error: no route matches that path.',
      hint: 'hint: {branch} is a real route.',
      placeholder: 'home, blog, help…',
      promptHint: 'Type home, blog, or help.',
      helpHome: 'home — go to the home page',
      helpBlog: 'blog — open the blog',
      helpHelp: 'help — list these commands',
      unknown: 'command not found: {cmd}. Try help.',
    },
    shelf: {
      title: 'While you’re here',
      blurb: 'A few notes from the blog. Posts are in English.',
      latest: 'Latest',
      sameShelf: 'Same shelf',
      firstNote: 'First note',
      allWriting: 'All writing',
    },
  },
};
