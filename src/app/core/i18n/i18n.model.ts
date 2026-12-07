import { Project } from '../models/project.model';

export type Language = 'fr' | 'en';
export type Theme = 'light' | 'dark';
export type LocalizedPage = 'home' | 'about' | 'skills' | 'portfolio' | 'author';

export interface NavigationContent {
  home: string;
  about: string;
  skills: string;
  portfolio: string;
  author: string;
  ariaLabel: string;
  languageLabel: string;
  skipLink: string;
}

export interface HomeContent {
  eyebrow: string;
  title: string;
  intro: string;
  projectsLink: string;
  authorLink: string;
  highlightsLabel: string;
  highlights: Array<{ title: string; description: string; page: LocalizedPage; linkLabel: string }>;
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  introduction: string[];
  timeline: Array<{ period: string; title: string; description: string }>;
  bridge: string;
  focusAreas: Array<{ title: string; description: string }>;
  nextStep: string;
  nextStepLink: string;
}

export interface SkillsContent {
  eyebrow: string;
  title: string;
  legendLabel: string;
  levels: { practiced: string; developing: string; objective: string };
  groups: Array<{ id: string; label: string; title: string; description: string; skills: Array<{ name: string; level: 'practiced' | 'developing' | 'objective' }> }>;
}

export interface PortfolioContent {
  eyebrow: string;
  title: string;
  intro: string;
  filtersLabel: string;
  filters: { all: string; 'data-ai': string; software: string; 'cloud-devops': string; automation: string; engineering: string };
  emptyState: string;
  cardLabels: { problem: string; outcome: string; technologies: string; highlights: string; repository: string };
}

export interface AuthorContent {
  eyebrow: string;
  title: string;
  intro: string;
  principlesLabel: string;
  principles: Array<{ title: string; description: string }>;
  manual: {
    title: string;
    subtitle: string;
    date: string;
    status: string;
    pages: number;
    audienceLabel: string;
    audience: string;
    description: string;
    topics: string[];
    coverLabel: string;
  };
  collectionTitle: string;
  collectionDescription: string;
}

export interface SiteContent {
  navigation: NavigationContent;
  footer: string;
  home: HomeContent;
  about: AboutContent;
  skills: SkillsContent;
  portfolio: PortfolioContent;
  author: AuthorContent;
  pageTitles: Record<LocalizedPage, string>;
  metaDescription: string;
  theme: { groupLabel: string; light: string; dark: string; activateLight: string; activateDark: string };
}

export type LocalizedProject = Project & { quadrantLabel: string };
