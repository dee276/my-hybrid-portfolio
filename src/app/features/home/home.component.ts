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
        'Une vue organisée des compétences en hardware, software, data et DevOps.',
      link: '/skills',
      linkLabel: 'Explorer les compétences',
    },
    {
      title: 'Projets-cadres',
      description:
        'Trois projets pour démontrer la capacité à relier systèmes, données et automatisation.',
      link: '/portfolio',
      linkLabel: 'Voir les projets',
    },
  ];
}