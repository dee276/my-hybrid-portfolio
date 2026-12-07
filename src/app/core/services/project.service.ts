// src/app/core/services/project.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { Project, ProjectFilter } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private projectsList = signal<Project[]>([
    {
      id: 'physics-engineering-hub',
      title: 'Physics Engineering Hub',
      subtitle: 'Simulation scientifique & laboratoire virtuel',
      description:
        "Une application Angular qui rend les calculs de statique, les diagrammes de corps libre et les rapports de laboratoire transparents et interactifs.",
      problem:
        "Transformer des problèmes de mécanique souvent résolus sur papier en outils visuels, vérifiables et réutilisables.",
      outcome:
        "Une V1 testée avec laboratoires d'équilibre 2D/3D, exports CSV/PNG, solveurs déterministes et déploiement reproductible.",
      quadrant: 'engineering',
      status: 'released',
      statusLabel: 'V1 complétée',
      techStack: ['Angular 20', 'TypeScript', 'Three.js', 'Docker', 'Terraform'],
      features: [
        'Équilibre 2D et 3D avec résidus de forces et de moments',
        'Diagrammes, mesures, rapports et exports scientifiques',
        'Tests automatisés et pipeline GitHub Pages sécurisé',
      ],
      gitLink: 'https://github.com/dee276/physics-engineering-hub',
    },
    {
      id: 'claude-code-java',
      title: 'AI Coding Agent — CodeCrafters',
      subtitle: 'Boucle agentique & appels d’outils',
      description:
        "Implémentation en Java d'un assistant de programmation piloté par un LLM dans le cadre du défi Build Your Own Claude Code.",
      problem:
        "Comprendre concrètement comment un agent relie requêtes HTTP, modèle de langage, outils et boucle d'exécution.",
      outcome:
        "Un agent minimal construit par étapes avec API compatible OpenAI et exécution d'outils typés.",
      quadrant: 'software',
      status: 'active',
      statusLabel: 'En développement',
      techStack: ['Java', 'Maven', 'REST', 'LLM APIs', 'Tool calling'],
      features: [
        'Requêtes vers une API de modèle de langage',
        'Définition et exécution d’outils',
        'Progression validée par les tests CodeCrafters',
      ],
      gitLink: 'https://github.com/dee276/codecrafters-claude-code',
    },
    {
      id: 'fleet-pulse',
      title: 'FleetPulse',
      subtitle: 'Application métier & analytique',
      description:
        "Plateforme web de gestion de flotte avec modèle relationnel, API JSON et indicateurs opérationnels.",
      problem:
        "Réunir gestion de véhicules, trajets et métriques dans une démonstration compacte de bout en bout.",
      outcome:
        "Une application Flask structurée avec ORM, endpoints REST et visualisations Chart.js.",
      quadrant: 'data-ai',
      status: 'released',
      statusLabel: 'Démonstrateur complété',
      techStack: ['Python', 'Flask', 'SQLAlchemy', 'SQLite', 'Chart.js'],
      features: [
        'Modèle Vehicle–Trip et persistance relationnelle',
        'API JSON et interface dynamique',
        'Calcul et visualisation de métriques de flotte',
      ],
      gitLink: 'https://github.com/dee276/fleetPulse',
    },
    {
      id: 'retail-analytics',
      title: 'Retail Analytics Platform',
      subtitle: 'Data engineering & décision',
      description:
        "Projet évolutif d'analyse de données de commerce de détail avec tableau de bord et environnement reproductible.",
      problem:
        "Passer de données publiques et transactionnelles à des indicateurs fiables pour la décision.",
      outcome:
        "Une fondation testée combinant Dash, MySQL, Poetry, Docker Compose et contrôles CI.",
      quadrant: 'data-ai',
      status: 'active',
      statusLabel: 'En développement',
      techStack: ['Python', 'Dash', 'MySQL', 'Docker', 'GitHub Actions'],
      features: [
        'Collecte, transformation et validation de données',
        'Qualité automatisée avec Ruff et pytest',
        'Architecture prête pour le déploiement',
      ],
      gitLink: 'https://github.com/dee276/data_analytics_project',
    },
    {
      id: 'vaadin-devops',
      title: 'Vaadin DevOps Learning',
      subtitle: 'Java, livraison et observabilité',
      description:
        "Application-laboratoire pour apprendre un flux DevOps complet à partir d'un service Java simple.",
      problem:
        "Étudier chaque couche de livraison logicielle sans masquer les mécanismes derrière une plateforme prête à l'emploi.",
      outcome:
        "Une base Spring Boot/Vaadin testée, versionnée et destinée à évoluer vers conteneurs, CI/CD et exploitation.",
      quadrant: 'cloud-devops',
      status: 'learning',
      statusLabel: 'Parcours actif',
      techStack: ['Java 25', 'Spring Boot', 'Vaadin', 'Maven', 'Docker'],
      features: [
        'Application et tests Maven reproductibles',
        'Progression DevOps découpée en jalons',
        'CI/CD, conteneurisation et SRE planifiés',
      ],
      gitLink: 'https://github.com/dee276/vaadin-devops-learning',
    },
    {
      id: 'industrial-automation',
      title: 'Cellule automatisée Festo',
      subtitle: 'PLC, GRAFCET & interface opérateur',
      description:
        "Commande d'une table rotative à six stations avec séquences de production, suivi des pièces et modes d'exploitation.",
      problem:
        "Coordonner chargement, perçage, vérification et éjection tout en conservant l'état de chaque pièce.",
      outcome:
        "Une logique ControlLogix structurée avec GRAFCET multi-graphes, registres de suivi et écrans PanelView.",
      quadrant: 'automation',
      status: 'released',
      statusLabel: 'Laboratoire complété',
      techStack: ['Studio 5000', 'ControlLogix', 'Ladder', 'GRAFCET', 'PanelView'],
      features: [
        'Séquençage d’une cellule à six stations',
        'Suivi des pièces et gestion des rejets',
        'IHM de production, maintenance et paramètres',
      ],
    },
  ]);

  readonly selectedFilter = signal<ProjectFilter>('all');

  readonly filteredProjects = computed(() => {
    const filter = this.selectedFilter();
    const allProjects = this.projectsList();

    if (filter === 'all') {
      return allProjects;
    }

    return allProjects.filter(project => project.quadrant === filter);
  });

  updateFilter(filter: ProjectFilter): void {
    this.selectedFilter.set(filter);
  }
}
