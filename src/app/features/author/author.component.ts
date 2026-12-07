import { Component } from '@angular/core';

interface Publication {
  title: string;
  subtitle: string;
  date: string;
  status: string;
  pages: number;
  audience: string;
  description: string;
  topics: string[];
}

@Component({
  selector: 'app-author',
  imports: [],
  templateUrl: './author.component.html',
  styleUrl: './author.component.scss',
})
export class AuthorComponent {
  protected readonly publications: Publication[] = [
    {
      title: 'GRAFCET et GEMMA — Manuel d’apprentissage',
      subtitle:
        'De zéro au niveau junior fonctionnel : Grafcet, machine de Moore, diagramme échelle et GEMMA',
      date: 'Décembre 2026',
      status: 'Manuel complété',
      pages: 89,
      audience: 'Étudiants de première et deuxième année et stagiaires arrivant sur un projet d’automatisation',
      description:
        "Un parcours progressif pour lire et écrire un GRAFCET, le traduire en Ladder, coordonner plusieurs graphes et structurer les modes de marche et d'arrêt avec le GEMMA.",
      topics: [
        'Algèbre de Boole',
        'GRAFCET niveaux 1 à 3',
        'Équations & machine de Moore',
        'Ladder & temporisations',
        'Multi-GRAFCET',
        'GEMMA & sécurité',
        'Exercices corrigés',
      ],
    },
  ];
}
