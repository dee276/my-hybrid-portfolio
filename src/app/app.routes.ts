import { Routes } from '@angular/router';

import { AboutComponent } from './features/about/about.component';
import { AuthorComponent } from './features/author/author.component';
import { HomeComponent } from './features/home/home.component';
import { PortfolioComponent } from './features/portfolio/portfolio.component';
import { SkillsMatrixComponent } from './features/skills-matrix/skills-matrix.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Dudley Orestil | Portfolio',
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'Parcours | Dudley Orestil',
  },
  {
    path: 'skills',
    component: SkillsMatrixComponent,
    title: 'Compétences | Dudley Orestil',
  },
  {
    path: 'portfolio',
    component: PortfolioComponent,
    title: 'Projets | Dudley Orestil',
  },
  {
    path: 'author',
    component: AuthorComponent,
    title: 'Auteur technique | Dudley Orestil',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
