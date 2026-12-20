export type ProjectQuadrant =
  | 'data-ai'
  | 'software'
  | 'cloud-devops'
  | 'automation'
  | 'engineering';

export type ProjectStatus = 'released' | 'active' | 'learning';

export type ProjectFilter = 'all' | ProjectQuadrant;

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  outcome: string;
  quadrant: ProjectQuadrant;
  quadrantLabel: string;
  status: ProjectStatus;
  statusLabel: string;
  techStack: string[];
  features: string[];
  gitLink?: string;
}
