export type ProjectQuadrant = 'data' | 'software' | 'devops' | 'hardware';

export type ProjectFilter = 'all' | ProjectQuadrant;

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  outcome: string;
  quadrant: ProjectQuadrant;
  techStack: string[];
  features: string[];
  gitLink?: string;
}