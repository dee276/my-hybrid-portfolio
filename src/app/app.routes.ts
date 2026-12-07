import { Routes } from '@angular/router';
import { AboutComponent } from './features/about/about.component';
import { AuthorComponent } from './features/author/author.component';
import { HomeComponent } from './features/home/home.component';
import { PortfolioComponent } from './features/portfolio/portfolio.component';
import { SkillsMatrixComponent } from './features/skills-matrix/skills-matrix.component';

const localizedChildren = (language: 'fr' | 'en'): Routes => {
  const titles = language === 'fr'
    ? { home: 'Dudley Orestil | Portfolio', about: 'Parcours | Dudley Orestil', skills: 'Compétences | Dudley Orestil', portfolio: 'Projets | Dudley Orestil', author: 'Auteur technique | Dudley Orestil' }
    : { home: 'Dudley Orestil | Portfolio', about: 'Background | Dudley Orestil', skills: 'Skills | Dudley Orestil', portfolio: 'Projects | Dudley Orestil', author: 'Technical author | Dudley Orestil' };

  return [
    { path: '', component: HomeComponent, title: titles.home },
    { path: 'about', component: AboutComponent, title: titles.about },
    { path: 'skills', component: SkillsMatrixComponent, title: titles.skills },
    { path: 'portfolio', component: PortfolioComponent, title: titles.portfolio },
    { path: 'author', component: AuthorComponent, title: titles.author },
    { path: '**', redirectTo: '' },
  ];
};

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'fr' },
  { path: 'fr', children: localizedChildren('fr') },
  { path: 'en', children: localizedChildren('en') },
  { path: 'about', redirectTo: 'fr/about' },
  { path: 'skills', redirectTo: 'fr/skills' },
  { path: 'portfolio', redirectTo: 'fr/portfolio' },
  { path: 'author', redirectTo: 'fr/author' },
  { path: '**', redirectTo: 'fr' },
];
