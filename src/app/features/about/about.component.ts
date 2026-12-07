import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface TimelineItem {
  period: string;
  title: string;
  description: string;
}

interface FocusArea {
  title: string;
  description: string;
}

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly timeline: TimelineItem[] = [
    {
      period: '2013 - 2016',
      title: 'Technique de génie physique',
      description:
        "Formation en électronique, instrumentation, mesure, signaux physiques et outils comme LabVIEW.",
    },
    {
      period: '2023 - 2026',
      title: 'Systèmes informatiques et électroniques',
      description:
        "Études universitaires à l'UQAM et approfondissement autonome en programmation, architecture logicielle, données et systèmes.",
    },
    {
      period: '2024 - 2026',
      title: 'Leadership d’opérations chez LXT',
      description:
        "Coordination d'équipe, intégration, assurance qualité, rapports de production et amélioration des processus.",
    },
    {
      period: '2026 - aujourd’hui',
      title: 'Génie de la production automatisée à l’ÉTS',
      description:
        "Développement d'un profil reliant automates industriels, conception, mécanique, logiciel, données et infrastructure cloud.",
    },
  ];

  protected readonly focusAreas: FocusArea[] = [
    {
      title: 'Comprendre le signal',
      description:
        "Lire un problème à partir de ses contraintes physiques : mesure, précision, bruit, instrumentation.",
    },
    {
      title: 'Structurer le logiciel',
      description:
        'Transformer un besoin technique en composants, services, modèles de données et interfaces claires.',
    },
    {
      title: 'Automatiser et exploiter',
      description:
        "Orchestrer une séquence industrielle, automatiser la livraison et transformer les données produites en information utile.",
    },
  ];
}
