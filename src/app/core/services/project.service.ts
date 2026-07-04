// src/app/core/services/project.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { Project, ProjectFilter } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  // 1. État source (privé) : La liste brute de tes projets phares
  private projectsList = signal<Project[]>([
    {
      id: 'smart-factory-iot',
      title: 'SmartFactory IoT Gateway',
      subtitle: 'IoT & Data Pipeline',
      description: 'Collecte et traitement de signaux physiques simulés en temps réel avec aiguillage vers un stockage NoSQL.',
      problem:
        "Relier des signaux physiques simulés à une chaîne logicielle capable de les nettoyer, structurer et stocker.",
      outcome:
        "Un pipeline démontrant le passage du monde matériel vers une donnée exploitable dans une base NoSQL.",
      quadrant: 'hardware',
      techStack: ['C++', 'Python', 'MongoDB', 'LabVIEW Logic'],
      features: [
        'Acquisition et simulation de signaux physiques (C++)',
        'Pipeline ETL de nettoyage et structuration (Python)',
        'Stockage flexible et persistance des données (MongoDB)'
      ],
      gitLink: 'https://github.com/DudleyOrestil/smart-factory-iot'
    },
    {
      id: 'lxtapp-architecture',
      title: 'LXTApp Architecture Engine',
      subtitle: 'Logiciel Pur & DevOps Costaud',
      description: 'Application métier robuste, hautement disponible, conteneurisée et déployée via des automatisations rigoureuses.',
      problem:
        "Structurer une application métier robuste avec une séparation claire entre logique, données et déploiement.",
      outcome:
        "Une architecture logicielle orientée maintenabilité, conteneurisation et automatisation CI/CD.",
      quadrant: 'software',
      techStack: ['C#', 'SQL', 'Docker', 'GitLab CI/CD'],
      features: [
        'Architecture logicielle multiniveaux (C#)',
        'Gestion et requêtage de base de données relationnelle (SQL)',
        'Conteneurisation d\'environnement et pipeline d\'automatisation (.gitlab-ci.yml)'
      ],
      gitLink: 'https://github.com/DudleyOrestil/lxtapp-engine'
    },
    {
      id: 'market-intelligence-scraper',
      title: 'Market Intelligence Automated Scraper',
      subtitle: 'Data Engineering & IA',
      description: 'Extraction automatisée de données du web à grande échelle combinée à de l\'analyse intelligente par modèle de langage.',
      problem:
        "Extraire et organiser des données web hétérogènes pour soutenir une analyse de marché plus rapide.",
      outcome:
        "Un flux de données combinant scraping, nettoyage, exploration et classification assistée par IA.",
      quadrant: 'data',
      techStack: ['Python', 'Jupyter Labs', 'GenAI API', 'SQL'],
      features: [
        'Scripts de web scraping automatisés et robustes (Python)',
        'Exploration et feature engineering sous Jupyter Labs',
        'Intégration d\'API d\'IA générative pour le tri et la classification automatique'
      ],
      gitLink: 'https://github.com/DudleyOrestil/market-scraper'
    }
  ]);

  // 2. État du filtre (public) : 'all' ou un quadrant spécifique ('data', 'software', etc.)
  readonly selectedFilter = signal<ProjectFilter>('all');

  // 3. État dérivé (synchrone et ultra-performant) : Projets filtrés automatiquement
  // En mode Zoneless, ce 'computed' recalculera la liste dès que 'selectedFilter' changera.
  readonly filteredProjects = computed(() => {
    const filter = this.selectedFilter();
    const allProjects = this.projectsList();

    if (filter === 'all') {
      return allProjects;
    }

    return allProjects.filter(project => project.quadrant === filter);
  });

  constructor() {}

  /**
   * Met à jour le filtre actif
   * @param filter Le nom du quadrant ou 'all'
   */
  updateFilter(filter: ProjectFilter): void {
    this.selectedFilter.set(filter);
  }
}
