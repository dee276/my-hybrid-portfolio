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
        "Approfondissement en programmation, architecture logicielle, bases de données et systèmes informatiques.",
    },
    {
      period: 'Aujourd’hui',
      title: 'Profil ingénieur hybride',
      description:
        "Construction d'un profil reliant matériel, logiciel, données et automatisation DevOps.",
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
      title: 'Exploiter les données',
      description:
        "Nettoyer, organiser et analyser des données pour les rendre utiles dans une application ou un pipeline.",
    },
  ];
}