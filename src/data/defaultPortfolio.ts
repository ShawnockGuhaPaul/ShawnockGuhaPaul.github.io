import type { PortfolioData } from '../types/portfolio.ts';

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    name: 'Shawnock Guha Paul',
    role: '',
    headline: '',
    lead: '',
    location: '',
    email: 'Shawnock1@gmail.com',
    githubUsername: 'ShawnockGuhaPaul',
    githubRepo: 'ShawnockGuhaPaul.github.io',
    liveSiteUrl: 'https://shawnockguhapaul.github.io/',
    avatarUrl: '/assets/aistudio/IMG_2378.JPG_13a1fba4.jpeg',
    heroImageUrl: '',
    metrics: [],
  },
  about: {
    intro: '',
    story: [],
    disciplines: [],
    principles: [],
  },
  education: [],
  certifications: [],
  work: [],
  timeline: [],
  family: {
    heading: '',
    intro: '',
    story: '',
    coverImageUrl: '',
    members: [],
    values: [],
  },
};
