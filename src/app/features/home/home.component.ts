import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Highlight {
  title: string;
  description: string;
  link: string;
  linkLabel: string;
}

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected readonly highlights: Highlight[] = [
    {
      title: 'Parcours hybride',
      description:
        'Un profil construit entre génie physique, systèmes informatiques et développement logiciel.',
      link: '/about',
      linkLabel: 'Lire le parcours',
    },
    {
      title: 'Matrice de compétences',
      description:
        'Une vue honnête de ce qui est pratiqué aujourd’hui et de ce qui est activement développé.',
      link: '/skills',
      linkLabel: 'Explorer les compétences',
    },
    {
      title: 'Projets d’ingénierie',
      description:
        'Des réalisations vérifiables en simulation, automatisation, logiciel, data et cloud.',
      link: '/portfolio',
      linkLabel: 'Voir les projets',
    },
    {
      title: 'Auteur technique',
      description:
        'Des manuels conçus pour transformer une progression technique en ressources pédagogiques structurées.',
      link: '/author',
      linkLabel: 'Découvrir les manuels',
    },
  ];
}
